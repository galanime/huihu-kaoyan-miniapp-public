# 研题库公开演示版

一个使用原生微信小程序构建的考研通信原理题库演示项目。它保留了院校选择、章节练习、模拟考试、答疑讨论、账号与订单等完整前端流程，并把数据层明确为本地 Mock。

本仓库可公开分享：不包含真实 AppID、AppSecret、API Key、Cookie、真实订单、真实用户手机号、支付链接或本地 AI 工作过程文件。

## 项目能力

- 学员入口：选择院校后进入对应题库。
- 学习闭环：章节练习、答题解析、模拟考试、错题与笔记。
- 社区闭环：讨论、答疑线程与老师/管理员工作台演示。
- 账号与订单：仅展示本地 Mock 校验，不接入真实支付。
- UI：使用 @vant/weapp 作为表单、标签、进度、弹层和单元格组件库。
- 产品 Agent 工作流：一句话客户需求可生成 PRD、信息架构、组件映射和验收清单。

## 启动

1. 安装依赖。

   npm install

2. 构建小程序 npm 组件。

   /Applications/wechatwebdevtools.app/Contents/MacOS/cli build-npm --project "$PWD" --lang zh

3. 在微信开发者工具中导入当前目录并编译。项目不携带 AppID，会以游客模式运行；需要真机调试时，请在本机私有配置中填写你自己的 AppID，不要提交该配置。

## 质量检查

    npm run check
    npm test
    npm run verify

## 本地演示数据

- 订单演示组合 1：手机号 13800000000，订单号 DEMO-VIP-001。
- 订单演示组合 2：手机号 13900000000，订单号 DEMO-VIP-002。
- 老师演示账号：teacher_demo / demo123。
- 管理员演示账号：admin_demo / demo123。

这些均为公开 Mock 数据，不对应真实用户或真实权限。

## 一句话产品工作流

    npm run plan:brief -- --brief "为考研学生做一个按院校刷通信原理题、看学习进度并提交答疑的小程序" --out ./artifacts/generated/kaoyan-demo

命令会输出 requirement.json、PRD.md、ia.json、component-map.json、implementation-plan.md 和 acceptance-checklist.md。它生成的是可审阅的产品规划包；真实接口、支付、发布和外部通知仍必须人工批准。

详细说明见：

- docs/PRD.md
- docs/AI_PRODUCT_MANAGER_AGENT_WORKFLOW.md
- docs/CLIENT_BRIEF_TO_MINIAPP_PROMPT.md
- docs/SANITIZATION_MANIFEST.md

## 目录

    app.js / app.json / app.wxss       小程序入口与全局样式
    pages/                             页面四件套
    utils/appStore.js                  本地 Mock 数据和状态逻辑
    assets/                            页面需要的本地素材
    workflow/                          产品 Agent 的状态机、组件目录与规划器
    docs/                              公开的产品与工程文档
    scripts/ tests/                    检查与测试

## 发布前注意

- 将 Mock 数据替换为受鉴权的服务端接口；订单与权益必须由服务端校验。
- 使用自有或授权的品牌资产、图片与学校标识；若商用或正式上线，应先完成授权核验。
- 将真实配置放到本机私有配置或受控密钥系统，不要写进 Git。
