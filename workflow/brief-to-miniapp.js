#!/usr/bin/env node
'use strict';

/**
 * 一句话需求规划器。
 * 它不调用模型、不写业务源码，也不发布小程序；职责是将客户简述转成
 * 可由人或具备代码执行权限的 Agent 继续消费的规范化产物。
 */
const fs = require('fs');
const path = require('path');
const catalog = require('./component-catalog.json');

const DOMAIN_RULES = [
  { id: 'education', name: '教育与学习', keywords: ['学习', '课程', '刷题', '题库', '考研', '学生', '知识点', '练习', '培训'], primaryAction: '开始学习并持续完成练习' },
  { id: 'commerce', name: '交易与服务', keywords: ['订单', '购买', '支付', '商品', '下单', '商城', '会员'], primaryAction: '找到服务并完成受控转化' },
  { id: 'community', name: '社区与协作', keywords: ['社区', '讨论', '答疑', '评论', '社群', '协作'], primaryAction: '发起交流、获得反馈并跟进处理状态' },
  { id: 'appointment', name: '预约与服务', keywords: ['预约', '排班', '到店', '咨询', '报名', '日程'], primaryAction: '选择合适时段并完成预约' }
];

const CAPABILITY_RULES = [
  { id: 'account', title: '账号与身份', keywords: ['登录', '注册', '账号', '用户', '学生', '会员'], pattern: 'onboarding' },
  { id: 'content', title: '核心内容', keywords: ['课程', '刷题', '题库', '商品', '服务', '预约', '任务'], pattern: 'content-list' },
  { id: 'progress', title: '进度与概览', keywords: ['进度', '统计', '数据', '计划', '学习'], pattern: 'dashboard' },
  { id: 'order', title: '订单与权益', keywords: ['订单', '购买', '支付', '会员', '权益'], pattern: 'settings' },
  { id: 'feedback', title: '反馈与协作', keywords: ['答疑', '评论', '反馈', '客服', '讨论', '上传'], pattern: 'feedback' }
];

function assertBrief(brief) {
  const value = String(brief || '').trim();
  if (!value) throw new Error('请通过 --brief 提供一句话需求。');
  if (value.length > 1000) throw new Error('一句话需求不应超过 1000 个字符，请先压缩为核心目标与约束。');
  return value;
}

function parseArgs(argv) {
  const options = { out: path.resolve(process.cwd(), 'artifacts', 'generated', 'brief-plan') };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--brief') {
      options.brief = argv[index + 1];
      index += 1;
    } else if (arg === '--out') {
      options.out = path.resolve(process.cwd(), argv[index + 1]);
      index += 1;
    } else if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else {
      throw new Error('未知参数：' + arg);
    }
  }
  return options;
}

function hasKeyword(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function inferDomain(brief) {
  const ranked = DOMAIN_RULES
    .map((rule) => Object.assign({}, rule, { score: rule.keywords.filter((keyword) => brief.includes(keyword)).length }))
    .sort((a, b) => b.score - a.score);
  return ranked[0].score > 0
    ? ranked[0]
    : { id: 'general', name: '通用服务', primaryAction: '完成核心服务任务', score: 0 };
}

function inferCapabilities(brief, domain) {
  const capabilities = CAPABILITY_RULES
    .filter((rule) => hasKeyword(brief, rule.keywords))
    .map((rule) => ({ id: rule.id, title: rule.title, pattern: rule.pattern }));
  const ensure = (item) => {
    if (!capabilities.some((capability) => capability.id === item.id)) capabilities.push(item);
  };
  ensure({ id: 'account', title: '账号与身份', pattern: 'onboarding' });
  ensure({ id: 'progress', title: '进度与概览', pattern: 'dashboard' });
  if (domain.id === 'education') ensure({ id: 'content', title: '核心内容', pattern: 'content-list' });
  if (domain.id === 'community') ensure({ id: 'feedback', title: '反馈与协作', pattern: 'feedback' });
  return capabilities;
}

function createPages(domain, capabilities) {
  const pages = [
    { id: 'onboarding', route: 'pages/login/login', title: '开始使用', task: '完成身份选择与必要信息收集', pattern: 'onboarding' },
    { id: 'home', route: 'pages/index/index', title: '首页', task: '让用户一眼看到状态，并' + domain.primaryAction, pattern: 'dashboard' }
  ];
  const addPage = (page) => {
    if (!pages.some((item) => item.id === page.id)) pages.push(page);
  };
  capabilities.forEach((capability) => {
    if (capability.id === 'content') addPage({ id: 'content', route: 'pages/content/content', title: capability.title, task: '浏览、筛选并进入核心内容详情', pattern: capability.pattern });
    if (capability.id === 'order') addPage({ id: 'account-order', route: 'pages/account-order/account-order', title: capability.title, task: '查看权益、提交受控订单校验', pattern: capability.pattern });
    if (capability.id === 'feedback') addPage({ id: 'feedback', route: 'pages/feedback/feedback', title: capability.title, task: '提交问题、查看处理状态并继续沟通', pattern: capability.pattern });
  });
  addPage({ id: 'profile', route: 'pages/profile/profile', title: '我的', task: '管理个人资料、设置和历史记录', pattern: 'settings' });
  return pages;
}

function componentMap(pages) {
  return pages.map((page) => {
    const pattern = catalog.patterns[page.pattern] || catalog.patterns.dashboard;
    return {
      pageId: page.id,
      route: page.route,
      uiPattern: page.pattern,
      components: pattern.components,
      acceptance: pattern.acceptance
    };
  });
}

function buildPrd(plan) {
  const pageRows = plan.pages.map((page) => '| ' + page.title + ' | ' + page.route + ' | ' + page.task + ' |').join('\n');
  const capabilityList = plan.capabilities.map((item) => '- ' + item.title + '：' + item.pattern + ' 交互模式。').join('\n');
  const flow = plan.pages.map((page, index) => (index + 1) + '. ' + page.title + '：' + page.task).join('\n');
  return '# ' + plan.productName + ' PRD（自动初稿）\n\n' +
    '## 1. 原始甲方需求\n\n> ' + plan.brief + '\n\n' +
    '## 2. 目标与用户\n\n' +
    '- 领域：' + plan.domain.name + '\n' +
    '- 核心业务目标：让目标用户能够' + plan.domain.primaryAction + '。\n' +
    '- 初始目标用户：待与甲方确认；当前按“微信小程序的高频移动端用户”建模。\n' +
    '- 成功信号：用户能在首次会话中完成核心任务；关键状态、错误和下一步行动可见。\n\n' +
    '## 3. 范围与非目标\n\n### 本期范围\n\n' + capabilityList + '\n\n' +
    '### 非目标\n\n' +
    '- 不在未经批准时接入真实支付、真实身份认证、生产数据库或外部消息发送。\n' +
    '- 不将真实 AppID、密钥、Cookie、客户数据或内部文档写入公开代码库。\n' +
    '- 不以“自动生成”替代产品验收、合规审查和发布审批。\n\n' +
    '## 4. 核心用户流程\n\n' + flow + '\n\n' +
    '## 5. 信息架构\n\n| 页面 | 路由 | 关键任务 |\n| --- | --- | --- |\n' + pageRows + '\n\n' +
    '## 6. 数据与接口边界\n\n' +
    '- 原型阶段：使用本地 Mock 数据，明确标识演示状态。\n' +
    '- 正式阶段：由后端提供受鉴权接口；订单、用户资料和支付结果必须服务端校验。\n' +
    '- 客户端仅保存完成体验所需的最小数据，不保存密钥或可复用会话凭证。\n\n' +
    '## 7. 验收标准\n\n' +
    '- 每个页面有明确用户任务、加载/空/错误状态与可返回路径。\n' +
    '- 使用受批准的组件库实现表单、列表、状态与反馈，且组件映射可追溯。\n' +
    '- 静态检查、单元测试和微信开发者工具编译通过。\n' +
    '- 涉及发布、真实后端、支付、品牌素材或个人数据时，具备人工审批记录。\n\n' +
    '## 8. 待确认问题\n\n' +
    '1. 用户的具体角色、使用频率和首个成功动作是什么？\n' +
    '2. 哪些数据必须接入真实后端，哪些可以继续使用 Mock？\n' +
    '3. 是否存在品牌规范、合规要求、发布时点或已有设计系统？\n';
}

function buildImplementationPlan(plan) {
  const componentRows = plan.componentMap
    .map((item) => '- ' + item.route + '：' + item.components.join('、'))
    .join('\n');
  return '# 实现计划（自动初稿）\n\n' +
    '## 阶段 1：需求与数据契约\n\n' +
    '- 固化 requirement.json、假设与待确认问题。\n' +
    '- 定义 Mock 数据结构、真实接口占位和错误返回格式。\n' +
    '- 对支付、身份、上传、地图、外部链接等高风险能力设置人工审批门。\n\n' +
    '## 阶段 2：页面与组件\n\n' + componentRows + '\n\n' +
    '- 先完成导航、空状态、加载状态和表单校验，再补充业务细节。\n' +
    '- 组件库版本固定在 ' + catalog.library + '@' + catalog.version + '，所有新增组件需写入页面 usingComponents。\n\n' +
    '## 阶段 3：质量门禁\n\n' +
    '1. 执行静态检查与公开仓库安全扫描。\n' +
    '2. 执行数据流/关键业务单元测试。\n' +
    '3. 在微信开发者工具中构建 npm 并编译。\n' +
    '4. 由产品负责人确认 PRD、页面流和真实接口边界。\n\n' +
    '## 自动化边界\n\n' +
    '自动化可以生成文档、页面骨架、组件配置和测试草案；发布、上传版本、接入支付、调用含真实数据的服务必须停止并交由人工批准。\n';
}

function buildAcceptanceChecklist(plan) {
  const pageItems = plan.pages.map((page) => '- [ ] ' + page.title + '：' + page.task).join('\n');
  return '# 验收清单（自动初稿）\n\n## 用户流程\n\n' + pageItems + '\n\n' +
    '## UI 与组件\n\n' +
    '- [ ] 每个页面的组件选择已记录在 component-map.json。\n' +
    '- [ ] 表单有输入校验、提交反馈和错误提示。\n' +
    '- [ ] 列表、加载与空数据状态均可用。\n' +
    '- [ ] 页面符合微信小程序安全区域与触控尺寸要求。\n\n' +
    '## 工程与安全\n\n' +
    '- [ ] npm run check 通过。\n' +
    '- [ ] npm test 通过。\n' +
    '- [ ] 微信开发者工具已完成 npm 构建与编译。\n' +
    '- [ ] 仓库不含真实 AppID、AppSecret、API Key、Cookie、真实手机号或未授权素材。\n' +
    '- [ ] 发布、支付、真实后端和外部通知均保留人工批准门。\n';
}

function buildPlan(brief, options) {
  const normalizedBrief = assertBrief(brief);
  const domain = inferDomain(normalizedBrief);
  const capabilities = inferCapabilities(normalizedBrief, domain);
  const pages = createPages(domain, capabilities);
  const plan = {
    schemaVersion: 1,
    createdAt: new Date().toISOString(),
    productName: (options && options.productName) || domain.name + '小程序',
    brief: normalizedBrief,
    domain: { id: domain.id, name: domain.name, primaryAction: domain.primaryAction },
    capabilities,
    assumptions: [
      '默认交付形态为原生微信小程序。',
      '默认先使用本地 Mock 数据验证核心流程。',
      '默认组件库为 @vant/weapp；如甲方已有设计系统，应在实现前替换组件目录。',
      '支付、真实账号、真实后端、品牌素材和发布均需人工批准。'
    ],
    pages
  };
  plan.componentMap = componentMap(pages);
  return plan;
}

function artifactContent(plan) {
  return {
    'requirement.json': JSON.stringify({ schemaVersion: plan.schemaVersion, brief: plan.brief, domain: plan.domain, capabilities: plan.capabilities, assumptions: plan.assumptions }, null, 2) + '\n',
    'assumptions.md': '# 假设与待确认项\n\n' + plan.assumptions.map((item) => '- ' + item).join('\n') + '\n',
    'PRD.md': buildPrd(plan),
    'ia.json': JSON.stringify({ pages: plan.pages }, null, 2) + '\n',
    'component-map.json': JSON.stringify({ library: catalog.library, version: catalog.version, pages: plan.componentMap }, null, 2) + '\n',
    'implementation-plan.md': buildImplementationPlan(plan),
    'acceptance-checklist.md': buildAcceptanceChecklist(plan),
    'run-manifest.json': JSON.stringify({
      state: 'prd_drafted',
      nextStates: ['clarify_or_assume', 'retrieve_context', 'design_ia', 'map_components', 'generate_plan', 'implement', 'verify', 'human_review'],
      guardrails: ['不得自动发布或上传版本。', '不得写入任何真实凭证、真实用户数据或真实 AppID。', '触及支付、真实接口和外部通知时必须人工批准。']
    }, null, 2) + '\n'
  };
}

function writeArtifacts(plan, outDir) {
  const target = path.resolve(outDir);
  fs.mkdirSync(target, { recursive: true });
  const contents = artifactContent(plan);
  Object.entries(contents).forEach(([name, content]) => fs.writeFileSync(path.join(target, name), content, 'utf8'));
  return Object.keys(contents).map((name) => path.join(target, name));
}

function printHelp() {
  process.stdout.write('用法：npm run plan:brief -- --brief \"一句话甲方需求\" [--out ./artifacts/generated/客户名称]\n' +
    '示例：npm run plan:brief -- --brief \"为考研学生做一个按院校刷通信原理题、看进度并提交答疑的小程序\" --out ./artifacts/generated/kaoyan-demo\n');
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) return printHelp();
  const plan = buildPlan(options.brief);
  const written = writeArtifacts(plan, options.out);
  process.stdout.write('已生成 ' + written.length + ' 个产品规划产物：' + options.out + '\n');
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    process.stderr.write('规划失败：' + error.message + '\n');
    process.exitCode = 1;
  }
}

module.exports = { artifactContent, buildPlan, inferCapabilities, inferDomain, parseArgs, writeArtifacts };
