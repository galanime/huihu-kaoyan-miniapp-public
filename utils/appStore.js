const FREE_LIMIT_PER_CHAPTER = 3;
const STORAGE_KEY = 'graduate_exam_session_v3';
const ORDER_IMPORT_DIR = '公开演示数据（未接入订单导入）';
const PURCHASE_URL = '';
const PURCHASED_USERS = {
  '13800000000': {
    purchaseTime: '2026-01-01',
    vipExpireTime: '2027-01-01',
    orderNo: 'DEMO-VIP-001'
  },
  '13900000000': {
    purchaseTime: '2026-01-08',
    vipExpireTime: '2027-01-08',
    orderNo: 'DEMO-VIP-002'
  }
};

const schools = [
  { id: 'bupt', name: '北京邮电大学', shortName: '北邮', code: '801', subject: '801通信原理', accent: '#1E64D6', logo: '/assets/schools/bupt.png', intro: '北邮 801 通信原理真题与高频错题', chapterCount: 12, totalQuestions: 42 },
  { id: 'bjtu', name: '北京交通大学', shortName: '北交', code: '891', subject: '891通信原理', accent: '#0F8C74', logo: '/assets/schools/bjtu.png', intro: '北交 891 通信原理高频知识点与章节练习', chapterCount: 10, totalQuestions: 36 },
  { id: 'ustb', name: '北京科技大学', shortName: '北科', code: '820', subject: '820通信原理', accent: '#E57A1F', logo: '/assets/schools/ustb.png', intro: '北科 820 重点题型与章节拆解', chapterCount: 8, totalQuestions: 28 },
  { id: 'njupt', name: '南京邮电大学', shortName: '南邮', code: '801', subject: '801通信原理', accent: '#7C3AED', logo: '/assets/schools/njupt.png', intro: '南邮 801 核心公式题与综合练习', chapterCount: 9, totalQuestions: 31 },
  { id: 'hebut', name: '河北工业大学', shortName: '河工', code: '891', subject: '891通信原理', accent: '#C2410C', logo: '/assets/schools/hebut.png', intro: '河工 891 章节真题与解析合集', chapterCount: 7, totalQuestions: 24 }
];

const banners = [
  { id: 'banner-1', title: '2027 考研通信原理冲刺班', desc: '轮播区可替换为课程资讯、限时优惠与上岸捷报。', background: 'background: linear-gradient(135deg, #153d8a, #1e64d6);' },
  { id: 'banner-2', title: '五校真题持续更新', desc: '精准覆盖北邮、北交、北科、南邮、河北工大。', background: 'background: linear-gradient(135deg, #0d6d5b, #10b981);' },
  { id: 'banner-3', title: '限时活动报名中', desc: '这里可展示机构活动、班课与公开课入口。', background: 'background: linear-gradient(135deg, #b25c12, #f59e0b);' }
];

const chaptersBySchool = {
  bupt: [
    { id: 'bupt-c1', num: 1, title: '信号的线性时不变系统', tags: ['冲激函数', '卷积运算', '系统响应'] },
    { id: 'bupt-c2', num: 2, title: '连续时间傅里叶变换', tags: ['频谱', '能量谱密度', '帕塞瓦尔'] },
    { id: 'bupt-c3', num: 3, title: '调制与解调', tags: ['AM', 'FM', '同步检波'] }
  ],
  bjtu: [
    { id: 'bjtu-c1', num: 1, title: '信号与系统基础', tags: ['抽样', '卷积', '系统函数'] },
    { id: 'bjtu-c2', num: 2, title: '频域分析', tags: ['傅里叶级数', '频谱搬移', '滤波'] },
    { id: 'bjtu-c3', num: 3, title: '数字基带传输', tags: ['码间串扰', '眼图', '奈奎斯特'] }
  ],
  ustb: [
    { id: 'ustb-c1', num: 1, title: '确定信号分析', tags: ['信号分类', '能量信号', '功率信号'] },
    { id: 'ustb-c2', num: 2, title: '模拟调制', tags: ['AM', 'SSB', '包络检波'] },
    { id: 'ustb-c3', num: 3, title: '数字通信概论', tags: ['PCM', '信道容量', '误码率'] }
  ],
  njupt: [
    { id: 'njupt-c1', num: 1, title: '傅里叶与拉普拉斯', tags: ['收敛域', '系统稳定性', '变换对'] },
    { id: 'njupt-c2', num: 2, title: '模拟通信系统', tags: ['调幅', '调频', '带宽'] },
    { id: 'njupt-c3', num: 3, title: '数字传输与PCM', tags: ['抽样', '量化', '编码'] }
  ],
  hebut: [
    { id: 'hebut-c1', num: 1, title: '随机过程基础', tags: ['平稳性', '自相关', '功率谱'] },
    { id: 'hebut-c2', num: 2, title: '基带传输', tags: ['匹配滤波', '无码间串扰', '误码率'] },
    { id: 'hebut-c3', num: 3, title: '数字调制', tags: ['2PSK', 'QPSK', '频带利用率'] }
  ]
};

const questionsByChapter = {
  'bupt-c1': [
    { id: 'bupt-c1-q1', schoolId: 'bupt', chapterId: 'bupt-c1', chapterTitle: '第1章 信号的线性时不变系统', knowledgeTags: ['量化', '信噪比'], questionType: 'judge', difficulty: 2, stem: '连续时间信号进行均匀量化时，量化级数 N 越大，则量化信噪比越高。', options: ['正确', '错误'], correctIndex: 0, explanation: '量化级数越多，量化间隔越小，量化噪声下降，因此量化信噪比提高。' },
    { id: 'bupt-c1-q2', schoolId: 'bupt', chapterId: 'bupt-c1', chapterTitle: '第1章 信号的线性时不变系统', knowledgeTags: ['卷积', '系统响应'], questionType: 'single', difficulty: 2, stem: 'LTI 系统的零状态响应可由输入信号与系统单位冲激响应的哪种运算得到？', options: ['卷积', '相关', '抽样', '积分变换'], correctIndex: 0, explanation: 'LTI 系统零状态响应等于输入信号与系统冲激响应的卷积。' },
    { id: 'bupt-c1-q3', schoolId: 'bupt', chapterId: 'bupt-c1', chapterTitle: '第1章 信号的线性时不变系统', knowledgeTags: ['冲激函数', '线性系统'], questionType: 'judge', difficulty: 1, stem: '冲激函数与任意信号卷积后的结果是该信号本身。', options: ['正确', '错误'], correctIndex: 0, explanation: '单位冲激函数是卷积单位元，与任意信号卷积后仍得到原信号。' },
    { id: 'bupt-c1-q4', schoolId: 'bupt', chapterId: 'bupt-c1', chapterTitle: '第1章 信号的线性时不变系统', knowledgeTags: ['阶跃响应', '系统函数'], questionType: 'judge', difficulty: 3, stem: '对于稳定因果 LTI 系统，其阶跃响应一定有界。', options: ['正确', '错误'], correctIndex: 0, explanation: '稳定系统对有界输入产生有界输出，单位阶跃是有界输入，因此其阶跃响应有界。' }
  ],
  'bupt-c2': [
    { id: 'bupt-c2-q1', schoolId: 'bupt', chapterId: 'bupt-c2', chapterTitle: '第2章 连续时间傅里叶变换', knowledgeTags: ['频谱', '傅里叶变换'], questionType: 'single', difficulty: 2, stem: '时域卷积对应频域中的哪种运算？', options: ['相乘', '相加', '微分', '积分'], correctIndex: 0, explanation: '卷积定理：时域卷积对应频域相乘。' },
    { id: 'bupt-c2-q2', schoolId: 'bupt', chapterId: 'bupt-c2', chapterTitle: '第2章 连续时间傅里叶变换', knowledgeTags: ['帕塞瓦尔', '能量谱'], questionType: 'single', difficulty: 2, stem: '帕塞瓦尔定理说明了信号时域能量与频域能量之间的什么关系？', options: ['相等', '成反比', '无法比较', '仅对周期信号成立'], correctIndex: 0, explanation: '帕塞瓦尔定理建立了信号时域与频域能量相等的对应关系。' }
  ],
  'bupt-c3': [
    { id: 'bupt-c3-q1', schoolId: 'bupt', chapterId: 'bupt-c3', chapterTitle: '第3章 调制与解调', knowledgeTags: ['AM', '同步检波'], questionType: 'single', difficulty: 3, stem: '同步检波主要用于恢复哪类调制信号？', options: ['普通调幅', '抑制载波调幅', '脉冲调幅', 'PCM 信号'], correctIndex: 1, explanation: '抑制载波调幅不能通过包络检波恢复，一般采用同步检波。' }
  ],
  'bjtu-c1': [
    { id: 'bjtu-c1-q1', schoolId: 'bjtu', chapterId: 'bjtu-c1', chapterTitle: '第1章 信号与系统基础', knowledgeTags: ['抽样', '奈奎斯特'], questionType: 'single', difficulty: 2, stem: '无失真抽样时，抽样频率至少应大于信号最高频率的多少倍？', options: ['1 倍', '2 倍', '3 倍', '4 倍'], correctIndex: 1, explanation: '根据奈奎斯特抽样定理，抽样频率至少为最高频率的 2 倍。' }
  ],
  'bjtu-c2': [
    { id: 'bjtu-c2-q1', schoolId: 'bjtu', chapterId: 'bjtu-c2', chapterTitle: '第2章 频域分析', knowledgeTags: ['频谱搬移', '调制'], questionType: 'single', difficulty: 2, stem: '信号与余弦信号相乘后，其频谱将发生什么？', options: ['频谱搬移', '频谱压缩', '频谱消失', '频谱反转'], correctIndex: 0, explanation: '与余弦信号相乘会造成频谱向正负载频方向搬移。' }
  ],
  'bjtu-c3': [
    { id: 'bjtu-c3-q1', schoolId: 'bjtu', chapterId: 'bjtu-c3', chapterTitle: '第3章 数字基带传输', knowledgeTags: ['眼图', '码间串扰'], questionType: 'single', difficulty: 3, stem: '眼图张开程度越大，通常说明系统什么情况越好？', options: ['误码性能', '带宽占用', '载波频率', '采样噪声'], correctIndex: 0, explanation: '眼图开口越大，码间串扰和噪声影响越小，误码性能更好。' }
  ],
  'ustb-c1': [
    { id: 'ustb-c1-q1', schoolId: 'ustb', chapterId: 'ustb-c1', chapterTitle: '第1章 确定信号分析', knowledgeTags: ['能量信号', '功率信号'], questionType: 'single', difficulty: 1, stem: '周期信号通常属于哪一类信号？', options: ['能量信号', '功率信号', '有限长信号', '随机信号'], correctIndex: 1, explanation: '典型周期信号能量无穷、平均功率有限，因此属于功率信号。' }
  ],
  'ustb-c2': [
    { id: 'ustb-c2-q1', schoolId: 'ustb', chapterId: 'ustb-c2', chapterTitle: '第2章 模拟调制', knowledgeTags: ['SSB', '包络检波'], questionType: 'single', difficulty: 2, stem: '单边带调制的主要优点是？', options: ['占用带宽更小', '实现更简单', '抗噪性能必然更好', '解调不需要同步'], correctIndex: 0, explanation: '单边带调制相较普通 AM 可节省带宽和发射功率。' }
  ],
  'ustb-c3': [
    { id: 'ustb-c3-q1', schoolId: 'ustb', chapterId: 'ustb-c3', chapterTitle: '第3章 数字通信概论', knowledgeTags: ['PCM', '量化'], questionType: 'single', difficulty: 2, stem: 'PCM 系统中，量化位数增加通常会带来什么变化？', options: ['误码率必增', '量化噪声减小', '带宽减小', '抽样频率下降'], correctIndex: 1, explanation: '量化位数增加会减小量化间隔，从而降低量化噪声。' }
  ],
  'njupt-c1': [
    { id: 'njupt-c1-q1', schoolId: 'njupt', chapterId: 'njupt-c1', chapterTitle: '第1章 傅里叶与拉普拉斯', knowledgeTags: ['收敛域', '稳定性'], questionType: 'single', difficulty: 3, stem: '拉普拉斯变换收敛域若包含虚轴，通常说明系统具有哪种性质？', options: ['稳定', '非因果', '时变', '离散'], correctIndex: 0, explanation: '对因果系统而言，收敛域包含虚轴通常表明系统稳定。' }
  ],
  'njupt-c2': [
    { id: 'njupt-c2-q1', schoolId: 'njupt', chapterId: 'njupt-c2', chapterTitle: '第2章 模拟通信系统', knowledgeTags: ['调频', '带宽'], questionType: 'single', difficulty: 2, stem: '在调频系统中，调制指数增大时通常会怎样？', options: ['带宽增大', '带宽减小', '载波消失', '调制波形不变'], correctIndex: 0, explanation: '根据卡森公式，调制指数增大通常会导致所需带宽增大。' }
  ],
  'njupt-c3': [
    { id: 'njupt-c3-q1', schoolId: 'njupt', chapterId: 'njupt-c3', chapterTitle: '第3章 数字传输与PCM', knowledgeTags: ['抽样', '编码'], questionType: 'single', difficulty: 2, stem: 'PCM 的基本流程正确顺序是？', options: ['编码-抽样-量化', '抽样-量化-编码', '量化-抽样-编码', '抽样-编码-量化'], correctIndex: 1, explanation: 'PCM 的标准流程是抽样、量化、编码。' }
  ],
  'hebut-c1': [
    { id: 'hebut-c1-q1', schoolId: 'hebut', chapterId: 'hebut-c1', chapterTitle: '第1章 随机过程基础', knowledgeTags: ['平稳性', '功率谱'], questionType: 'single', difficulty: 2, stem: '宽平稳随机过程的均值应满足什么条件？', options: ['与时间无关', '随时间线性增长', '恒为 0', '只与频率相关'], correctIndex: 0, explanation: '宽平稳随机过程的一阶矩应与时间无关。' }
  ],
  'hebut-c2': [
    { id: 'hebut-c2-q1', schoolId: 'hebut', chapterId: 'hebut-c2', chapterTitle: '第2章 基带传输', knowledgeTags: ['匹配滤波', '奈奎斯特'], questionType: 'single', difficulty: 3, stem: '匹配滤波器设计的主要目标是什么？', options: ['最大化输出信噪比', '减小载波频率', '压缩带宽到最小', '消除抽样时钟'], correctIndex: 0, explanation: '匹配滤波器在给定噪声条件下可最大化判决时刻输出信噪比。' }
  ],
  'hebut-c3': [
    { id: 'hebut-c3-q1', schoolId: 'hebut', chapterId: 'hebut-c3', chapterTitle: '第3章 数字调制', knowledgeTags: ['QPSK', '频带利用率'], questionType: 'single', difficulty: 2, stem: '与 2PSK 相比，QPSK 的突出优势是？', options: ['频带利用率更高', '实现更简单', '不需要同步', '抗噪一定更强'], correctIndex: 0, explanation: 'QPSK 每个码元可携带 2 比特，因此频带利用率更高。' }
  ]
};

const userSession = { loggedIn: false, userId: 'user_001', nickname: '张同学', avatarText: '张', avatarUrl: '', phone: '', selectedSchoolId: '', vipStatus: 'free', vipExpireTime: '', purchaseTime: '', orderNo: '', checkIn: { dates: ['2026-04-01', '2026-04-02'], continuous: 2, total: 15 } };
const answerRecords = {};
const notes = [
  { id: 'note-seed-1', questionId: 'bupt-c1-q1', schoolId: 'bupt', schoolName: '北京邮电大学', chapterId: 'bupt-c1', chapterTitle: '第1章 信号的线性时不变系统', questionStem: '连续时间信号进行均匀量化时，量化级数 N 越大，则量化信噪比越高。', author: '学长A', content: '记忆点：均匀量化信噪比约等于 6.02B + 1.76，B 越大说明量化级数越多。', type: 'note', likesCount: 42, repliesCount: 8, createdAt: '今天 09:20', images: [] }
];
const discussionPosts = [
  { id: 'post-1', schoolId: 'all', schoolName: '公共讨论', chapterId: '', chapterTitle: '', title: '北邮和河北工大的通信原理考法区别大吗？', content: '我感觉北邮更重概念辨析，河北工大更喜欢把公式和调制系统放在一起考。', author: '张同学', likesCount: 12, repliesCount: 3, createdAt: '今天 08:45', images: [] }
];
const qaPosts = [
  { id: 'qa-1', qaType: 'question', title: '题目答疑：量化信噪比怎么快速判断？', content: '做判断题时，看到量化级数增加和量化信噪比提高是否可以直接判对？', author: '张同学', schoolId: 'bupt', schoolName: '北京邮电大学', chapterId: 'bupt-c1', chapterTitle: '第1章 信号的线性时不变系统', questionId: 'bupt-c1-q1', questionStem: '连续时间信号进行均匀量化时，量化级数 N 越大，则量化信噪比越高。', createdAt: '今天 10:30', images: [], repliesCount: 2, statusText: '待答复' },
  { id: 'qa-2', qaType: 'feedback', title: '反馈答疑：想补充图片说明题干排版', content: '这里演示反馈类答疑，后续可带图片上传给客服处理。', author: '管理员', schoolId: 'all', schoolName: '反馈中心', chapterId: '', chapterTitle: '', questionId: '', questionStem: '', createdAt: '今天 11:10', images: [], repliesCount: 1, statusText: '处理中' }
];
const questionStats = {};

function ensureStats() {
  Object.keys(questionsByChapter).forEach((chapterId) => {
    questionsByChapter[chapterId].forEach((question, index) => {
      if (!questionStats[question.id]) {
        const totalAttempts = 80 + index * 17;
        questionStats[question.id] = {
          totalAttempts,
          correctCount: Math.round(totalAttempts * (0.58 + index * 0.05)),
          optionStats: question.options.map((_, optionIndex) => ({ selected: Math.max(5, Math.round(totalAttempts / question.options.length) + optionIndex * 3), wrong: optionIndex === question.correctIndex ? 0 : 8 + optionIndex * 4 }))
        };
      }
    });
  });
}
ensureStats();

function clone(data) { return JSON.parse(JSON.stringify(data)); }
function optionLabel(index) { return ['A', 'B', 'C', 'D'][index] || ''; }
function normalizePhone(phone) { return String(phone || '').replace(/\D/g, ''); }
function applyPurchaseStatusByPhone(phone) {
  const normalizedPhone = normalizePhone(phone);
  const purchaseInfo = PURCHASED_USERS[normalizedPhone];
  if (purchaseInfo) {
    userSession.vipStatus = 'active';
    userSession.purchaseTime = purchaseInfo.purchaseTime;
    userSession.vipExpireTime = purchaseInfo.vipExpireTime;
    userSession.orderNo = purchaseInfo.orderNo;
    return true;
  }
  userSession.vipStatus = 'free';
  userSession.purchaseTime = '';
  userSession.vipExpireTime = '';
  userSession.orderNo = '';
  return false;
}
function getStorage() {
  if (typeof wx === 'undefined' || !wx.getStorageSync) return null;
  try { return wx.getStorageSync(STORAGE_KEY) || null; } catch (error) { return null; }
}
function saveStorage() {
  if (typeof wx === 'undefined' || !wx.setStorageSync) return;
  try { wx.setStorageSync(STORAGE_KEY, clone(userSession)); } catch (error) {}
}
const cachedSession = getStorage();
if (cachedSession) Object.assign(userSession, cachedSession);

function getSchools() { return clone(schools); }
function findSchool(schoolId) { return schools.find((item) => item.id === schoolId) || schools[0]; }
function getCurrentSchool() { return findSchool(userSession.selectedSchoolId || schools[0].id); }
function getChapterQuestions(chapterId) { return questionsByChapter[chapterId] || []; }

function getUserStats() {
  const records = Object.values(answerRecords);
  const totalQuestions = records.length;
  const correctCount = records.filter((item) => item.isCorrect).length;
  const accuracyRate = totalQuestions ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const noteCount = notes.filter((item) => item.author === userSession.nickname).length;
  return { totalQuestions, correctCount, accuracyRate, noteCount };
}
function getHomeBanners() { return clone(banners); }
function getChapterPageData(mode) {
  const school = getCurrentSchool();
  return {
    school,
    mode: mode || 'chapter',
    tabs: [ { id: 'chapter', text: '📖 按章节' }, { id: 'knowledge', text: '📌 知识点合集' } ],
    chapters: (chaptersBySchool[school.id] || []).map((chapter) => {
      const questions = getChapterQuestions(chapter.id).map((question, index) => {
        const record = answerRecords[question.id];
        const locked = userSession.vipStatus !== 'active' && index >= FREE_LIMIT_PER_CHAPTER;
        return { id: question.id, title: question.stem, tags: question.knowledgeTags, difficulty: question.difficulty, locked, statusText: locked ? '会员解锁' : record ? (record.isCorrect ? '已答对' : '已答错') : '未作答', statusClass: locked ? 'is-locked' : record ? (record.isCorrect ? 'is-right' : 'is-wrong') : 'is-pending' };
      });
      const completed = questions.filter((item) => item.statusText !== '未作答' && item.statusText !== '会员解锁').length;
      return { ...chapter, chapterTitle: `第${chapter.num}章 ${chapter.title}`, questionCount: questions.length, completed, progress: questions.length ? Math.round((completed / questions.length) * 100) : 0, progressText: `${completed}/${questions.length}题`, questions };
    })
  };
}
function previousQuestionId(list, questionId) { const index = list.findIndex((item) => item.id === questionId); return index > 0 ? list[index - 1].id : ''; }
function nextQuestionId(list, questionId) { const index = list.findIndex((item) => item.id === questionId); return index >= 0 && index < list.length - 1 ? list[index + 1].id : ''; }
function getQuestionDetail(questionId) {
  const question = Object.values(questionsByChapter).flat().find((item) => item.id === questionId);
  if (!question) return null;
  const record = answerRecords[questionId] || null;
  const stats = questionStats[questionId];
  const questionList = getChapterQuestions(question.chapterId);
  const isVip = userSession.vipStatus === 'active';
  let mostWrongIndex = -1;
  let mostWrongRate = -1;
  stats.optionStats.forEach((item, index) => {
    if (index !== question.correctIndex && item.selected > 0) {
      const rate = item.wrong / item.selected;
      if (rate > mostWrongRate) { mostWrongRate = rate; mostWrongIndex = index; }
    }
  });
  const selectedIndex = record ? record.selectedIndex : -1;
  const isCorrect = record ? record.isCorrect : false;
  const phoneTail = userSession.phone ? userSession.phone.slice(-4) : '8888';
  return {
    ...question,
    school: findSchool(question.schoolId),
    optionItems: question.options.map((text, index) => ({ index, label: optionLabel(index), text, selected: selectedIndex === index })),
    result: record ? { selectedAnswerText: `${optionLabel(selectedIndex)}. ${question.options[selectedIndex]}`, correctAnswerText: `${optionLabel(question.correctIndex)}. ${question.options[question.correctIndex]}`, resultText: isCorrect ? '回答正确' : '回答错误', resultClass: isCorrect ? 'is-right-text' : 'is-wrong-text' } : null,
    permission: { isVip, statsEnabled: isVip, noteEnabled: isVip, freeHint: isVip ? '' : '免费用户仅可体验每章前 3 题，统计与笔记功能需开通会员。' },
    stats: { totalAttempts: stats.totalAttempts, accuracyRate: stats.totalAttempts ? Math.round((stats.correctCount / stats.totalAttempts) * 100) : 0, mostWrongOption: mostWrongIndex >= 0 ? { label: optionLabel(mostWrongIndex), text: question.options[mostWrongIndex], wrongRate: Math.round(mostWrongRate * 100) } : null },
    comments: notes.filter((item) => item.questionId === questionId).map((item) => ({ ...item, typeLabel: item.type === 'note' ? '笔记' : '评论' })),
    prevQuestionId: previousQuestionId(questionList, questionId),
    nextQuestionId: nextQuestionId(questionList, questionId),
    watermarkText: `${phoneTail} ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`
  };
}
function submitAnswer(questionId, selectedIndex) {
  const question = getQuestionDetail(questionId);
  if (!question) return null;
  const isCorrect = question.correctIndex === selectedIndex;
  answerRecords[questionId] = { questionId, schoolId: question.schoolId, chapterId: question.chapterId, selectedIndex, isCorrect, submittedAt: '刚刚' };
  const stats = questionStats[questionId];
  stats.totalAttempts += 1;
  if (isCorrect) stats.correctCount += 1;
  if (stats.optionStats[selectedIndex]) {
    stats.optionStats[selectedIndex].selected += 1;
    if (!isCorrect) stats.optionStats[selectedIndex].wrong += 1;
  }
  return getQuestionDetail(questionId);
}
function addQuestionNote(questionId, content, type, images) {
  const detail = getQuestionDetail(questionId);
  if (!detail || !content.trim() || userSession.vipStatus !== 'active') return null;
  const entry = { id: `note-${Date.now()}`, creatorId: userSession.userId, questionId, schoolId: detail.school.id, schoolName: detail.school.name, chapterId: detail.chapterId, chapterTitle: detail.chapterTitle, questionStem: detail.stem, author: userSession.nickname, content: content.trim(), type, likesCount: 0, repliesCount: 0, createdAt: '刚刚', images: images || [] };
  notes.unshift(entry);
  return entry;
}

const STAFF_LOGIN_HINT = '公开演示账号：teacher_demo / demo123；管理员演示账号：admin_demo / demo123。仅用于本地 Mock 流程。';
const staffAccounts = [
  { id: 'teacher-1', account: 'teacher_demo', password: 'demo123', role: 'teacher', name: '答疑老师 A', avatarText: 'A', title: '答疑老师', schoolIds: ['bupt', 'bjtu'], featured: true, expertBadge: '演示答疑' },
  { id: 'teacher-2', account: 'teacher_demo_2', password: 'demo123', role: 'teacher', name: '答疑老师 B', avatarText: 'B', title: '课程老师', schoolIds: ['ustb', 'njupt', 'hebut'], featured: false, expertBadge: '' },
  { id: 'admin-1', account: 'admin_demo', password: 'demo123', role: 'admin', name: '演示管理员', avatarText: '管', title: '运营工作台', schoolIds: ['all'], featured: true, expertBadge: '公开演示' }
];
const discussionReplies = {
  'post-1': [
    { id: 'post-1-r1', senderRole: 'teacher', senderName: '答疑老师 A', content: '不同院校的侧重点不同，建议按院校单独整理错题本，并持续复盘高频错因。', createdAt: '今天 12:20', isOfficial: true }
  ],
  'note-seed-1': [
    { id: 'note-seed-1-r1', senderRole: 'teacher', senderName: '答疑老师 B', content: '这个公式非常高频，建议和量化位数、量化间隔一起记。', createdAt: '今天 09:45', isOfficial: true }
  ]
};
const qaThreads = [
  {
    id: 'qa-1',
    qaType: 'question',
    title: '题目答疑：量化信噪比怎么快速判断？',
    content: '做判断题时，看到量化级数增加和量化信噪比提高是否可以直接判对？',
    author: '张同学',
    creatorId: 'user_001',
    schoolId: 'bupt',
    schoolName: '北京邮电大学',
    chapterId: 'bupt-c1',
    chapterTitle: '第1章 信号的线性时不变系统',
    questionId: 'bupt-c1-q1',
    questionStem: '连续时间信号进行均匀量化时，量化级数 N 越大，则量化信噪比越高。',
    createdAt: '今天 10:30',
    updatedAt: '今天 11:05',
    images: [],
    priority: 'high',
    status: 'processing',
    assignedTeacherId: 'teacher-1',
    transfers: [],
    rating: null,
    messages: [
      { id: 'qa-1-m1', senderRole: 'student', senderName: '张同学', content: '做判断题时，看到量化级数增加和量化信噪比提高是否可以直接判对？', createdAt: '今天 10:30', type: 'question', images: [] },
      { id: 'qa-1-m2', senderRole: 'teacher', senderName: '答疑老师 A', content: '在“均匀量化、其余条件不变”的前提下可以直接判对，考试里要同时关注量化位数和量化级数的关系。', createdAt: '今天 11:05', type: 'reply', images: [] }
    ]
  },
  {
    id: 'qa-2',
    qaType: 'feedback',
    title: '反馈答疑：题干排版希望支持图片补充',
    content: '这里演示反馈类答疑，后续可带图片上传给客服处理。',
    author: '张同学',
    creatorId: 'user_001',
    schoolId: 'all',
    schoolName: '反馈中心',
    chapterId: '',
    chapterTitle: '',
    questionId: '',
    questionStem: '',
    createdAt: '今天 11:10',
    updatedAt: '今天 11:18',
    images: [],
    priority: 'medium',
    status: 'pending',
    assignedTeacherId: '',
    transfers: [],
    rating: null,
    messages: [
      { id: 'qa-2-m1', senderRole: 'student', senderName: '张同学', content: '这里演示反馈类答疑，后续可带图片上传给客服处理。', createdAt: '今天 11:10', type: 'question', images: [] }
    ]
  }
];
const examRecords = {};

function ensureSessionShape() {
  Object.assign(userSession, {
    userType: userSession.userType || 'student',
    staffId: userSession.staffId || '',
    roleTitle: userSession.roleTitle || '',
    loginName: userSession.loginName || '',
    avatarUrl: userSession.avatarUrl || '',
    activeExamId: userSession.activeExamId || '',
    activeExamStartedAt: userSession.activeExamStartedAt || '',
    selectedSchoolId: userSession.selectedSchoolId || schools[0].id
  });
}
function getStaffAccountById(staffId) {
  return staffAccounts.find((item) => item.id === staffId) || null;
}
function getStaffMetaByName(name) {
  return staffAccounts.find((item) => item.name === name) || null;
}
function getAdminAccount() {
  return staffAccounts.find((item) => item.role === 'admin') || null;
}
function getStaffAccountByCredentials(account, password) {
  return staffAccounts.find((item) => item.account === String(account || '').trim() && item.password === String(password || '').trim()) || null;
}
function getTeacherDirectory() {
  return staffAccounts.filter((item) => item.role === 'teacher').map((item) => {
    const ownedThreads = qaThreads.filter((thread) => thread.assignedTeacherId === item.id);
    const avgRating = ownedThreads.filter((thread) => thread.rating && thread.rating.score).length
      ? (ownedThreads.filter((thread) => thread.rating && thread.rating.score).reduce((sum, thread) => sum + thread.rating.score, 0) / ownedThreads.filter((thread) => thread.rating && thread.rating.score).length).toFixed(1)
      : '暂无';
    return {
      id: item.id,
      name: item.name,
      title: item.title,
      schoolText: item.schoolIds.includes('all') ? '全部院校' : item.schoolIds.map((schoolId) => findSchool(schoolId).shortName).join(' / '),
      pendingCount: ownedThreads.filter((thread) => thread.status !== 'resolved').length,
      avgRating
    };
  });
}
function buildExamQuestionsForSchool(schoolId) {
  return Object.values(questionsByChapter)
    .flat()
    .filter((item) => item.schoolId === schoolId)
    .slice(0, 6)
    .map((item) => clone(item));
}
const examDefinitions = schools.map((school, index) => {
  const objectiveCount = buildExamQuestionsForSchool(school.id).length;
  return {
    id: `exam-${school.id}-01`,
    schoolId: school.id,
    title: `${school.shortName}${school.code} 通信原理模拟卷 01`,
    subtitle: `${school.name} ${school.code} 专项阶段测试`,
    durationMinutes: 45 + index * 5,
    objectiveCount,
    subjectiveCount: 1,
    totalScore: objectiveCount * 10,
    tags: ['模拟考试', '自动判分', '阶段自测'],
    description: '客观题提交后自动判分，主观题部分为后续人工批改预留。'
  };
});
function getExamDefinition(examId) {
  return examDefinitions.find((item) => item.id === examId) || null;
}
function getExamRecordKey(examId) {
  return `${userSession.userId}_${examId}`;
}
function updateThreadDerivedFields(thread) {
  const assignedTeacher = getStaffAccountById(thread.assignedTeacherId);
  thread.assignedTeacherName = assignedTeacher ? assignedTeacher.name : '待分配';
  thread.repliesCount = thread.messages.filter((item) => item.senderRole !== 'student').length;
  thread.followUpCount = thread.messages.filter((item) => item.type === 'followup').length;
  thread.statusText = {
    pending: '待处理',
    processing: '处理中',
    waiting: '待学员补充',
    resolved: '已解决'
  }[thread.status] || '处理中';
  thread.priorityText = {
    high: '高优先级',
    medium: '普通',
    low: '低优先级'
  }[thread.priority] || '普通';
}
function decorateDiscussionItem(item) {
  const replies = discussionReplies[item.id] || [];
  const officialReply = replies.find((reply) => reply.isOfficial) || null;
  const replyMeta = officialReply ? getStaffMetaByName(officialReply.senderName) : null;
  return {
    ...item,
    officialReply: officialReply ? {
      ...officialReply,
      senderLabel: officialReply.senderName,
      expertBadge: replyMeta && replyMeta.expertBadge ? replyMeta.expertBadge : '',
      isFeatured: Boolean(replyMeta && replyMeta.featured),
      isBlackGold: Boolean(replyMeta && replyMeta.role === 'admin')
    } : null,
    officialReplies: clone(replies),
    repliesCount: item.repliesCount + replies.length
  };
}

ensureSessionShape();
qaThreads.forEach(updateThreadDerivedFields);

function syncIdentityProfile() {
  ensureSessionShape();
  if (userSession.userType === 'student') {
    userSession.nickname = userSession.nickname || '张同学';
    userSession.avatarText = userSession.avatarText || (userSession.nickname ? userSession.nickname.slice(0, 1) : '学');
    userSession.roleTitle = '考研学员';
    userSession.loginName = '';
    return;
  }
  const staff = getStaffAccountById(userSession.staffId);
  if (!staff) return;
  userSession.nickname = staff.name;
  userSession.avatarText = staff.avatarText;
  userSession.roleTitle = staff.title;
  userSession.loginName = staff.account;
}
function decorateQaThread(thread) {
  updateThreadDerivedFields(thread);
  const schoolName = thread.schoolId === 'all' ? '反馈中心' : findSchool(thread.schoolId).name;
  const lastMessage = thread.messages[thread.messages.length - 1];
  const admin = getAdminAccount();
  return {
    ...clone(thread),
    schoolName,
    assigneeText: thread.assignedTeacherId ? thread.assignedTeacherName : '待分配',
    lastMessagePreview: lastMessage ? lastMessage.content : '',
    lastMessageTime: lastMessage ? lastMessage.createdAt : thread.updatedAt,
    adminName: admin ? admin.name : '演示管理员',
    canRate: userSession.userType === 'student' && thread.status === 'resolved' && !thread.rating,
    hasRated: Boolean(thread.rating)
  };
}
function getRoleLabel() {
  return userSession.userType === 'student' ? '学员' : (userSession.userType === 'teacher' ? '教师' : '管理员');
}
function getLoginState() {
  ensureSessionShape();
  syncIdentityProfile();
  return {
    loggedIn: userSession.loggedIn,
    userType: userSession.userType,
    roleLabel: getRoleLabel(),
    selectedSchoolId: userSession.selectedSchoolId,
    phone: userSession.phone,
    orderNo: userSession.orderNo,
    schools: getSchools(),
    staffHint: STAFF_LOGIN_HINT,
    allowStudentEntry: true
  };
}
function loginWithSchool(schoolId, phone) {
  ensureSessionShape();
  userSession.loggedIn = true;
  userSession.userType = 'student';
  userSession.staffId = '';
  userSession.nickname = '张同学';
  userSession.avatarText = '张';
  userSession.avatarUrl = '';
  userSession.selectedSchoolId = schoolId || schools[0].id;
  userSession.phone = normalizePhone(phone);
  applyPurchaseStatusByPhone('');
  syncIdentityProfile();
  saveStorage();
  return { success: true };
}
function loginWithStaff(account, password) {
  const staff = getStaffAccountByCredentials(account, password);
  if (!staff) {
    return { success: false, message: '账号或密码错误，请检查教师/管理员测试账号' };
  }
  userSession.loggedIn = true;
  userSession.userType = staff.role;
  userSession.staffId = staff.id;
  userSession.selectedSchoolId = staff.schoolIds.includes('all') ? schools[0].id : staff.schoolIds[0];
  userSession.avatarUrl = '';
  userSession.phone = '';
  userSession.vipStatus = 'active';
  userSession.vipExpireTime = '';
  userSession.purchaseTime = '';
  userSession.orderNo = '';
  syncIdentityProfile();
  saveStorage();
  return { success: true, role: staff.role };
}
function bindPhone(phone) {
  if (userSession.userType !== 'student') {
    return { success: false, message: '教师/管理员账号无需绑定手机号' };
  }
  const normalizedPhone = normalizePhone(phone);
  if (!/^1\d{10}$/.test(normalizedPhone)) {
    return { success: false, message: '请输入正确的 11 位手机号' };
  }
  userSession.phone = normalizedPhone;
  applyPurchaseStatusByPhone('');
  saveStorage();
  return {
    success: true,
    message: '手机号绑定成功，请继续输入订单号完成演示匹配',
    isVip: false
  };
}
function switchSchool(schoolId) {
  if (userSession.userType !== 'student') return;
  userSession.selectedSchoolId = schoolId;
  saveStorage();
}
function verifyOrder(orderNo) {
  if (userSession.userType !== 'student') {
    return { success: false, message: '教师/管理员账号无需匹配订单' };
  }
  const value = (orderNo || '').trim();
  if (!value) return { success: false, message: '请输入订单号' };
  if (!userSession.phone) return { success: false, message: '请先绑定手机号，再核对订单' };
  const purchaseInfo = PURCHASED_USERS[normalizePhone(userSession.phone)];
  if (!purchaseInfo) {
    applyPurchaseStatusByPhone('');
    saveStorage();
    return { success: false, message: '该手机号无公开演示订单，当前显示未购买' };
  }
  if (purchaseInfo.orderNo !== value) {
    applyPurchaseStatusByPhone('');
    saveStorage();
    return { success: false, message: '订单号与手机号不匹配，请使用 README 中的演示组合' };
  }
  applyPurchaseStatusByPhone(userSession.phone);
  saveStorage();
  return { success: true, message: '演示订单匹配成功，已显示 VIP 状态', expireTime: userSession.vipExpireTime };
}
function logoutUser() {
  userSession.loggedIn = false;
  userSession.userType = 'student';
  userSession.staffId = '';
  userSession.nickname = '张同学';
  userSession.avatarText = '张';
  userSession.avatarUrl = '';
  userSession.roleTitle = '';
  userSession.loginName = '';
  userSession.selectedSchoolId = schools[0].id;
  userSession.phone = '';
  userSession.vipStatus = 'free';
  userSession.vipExpireTime = '';
  userSession.purchaseTime = '';
  userSession.orderNo = '';
  userSession.activeExamId = '';
  userSession.activeExamStartedAt = '';
  syncIdentityProfile();
  saveStorage();
}
function getStudentDashboard() {
  const school = getCurrentSchool();
  const chapterList = chaptersBySchool[school.id] || [];
  const answeredInSchool = Object.values(answerRecords).filter((item) => item.schoolId === school.id);
  const correctInSchool = answeredInSchool.filter((item) => item.isCorrect).length;
  const myOpenThreads = qaThreads.filter((thread) => thread.creatorId === userSession.userId && thread.status !== 'resolved').length;
  return {
    mode: 'student',
    school,
    roleLabel: '学员',
    banners: getHomeBanners(),
    vipStatus: userSession.vipStatus,
    summaryTips: [
      { label: '待处理答疑', value: `${myOpenThreads} 条` },
      { label: '模拟考试', value: `${examDefinitions.filter((item) => item.schoolId === school.id).length} 套` }
    ],
    statsBar: {
      chapterCount: school.chapterCount,
      totalQuestions: school.totalQuestions,
      completed: answeredInSchool.length,
      accuracy: answeredInSchool.length ? Math.round((correctInSchool / answeredInSchool.length) * 100) : 0
    },
    shortcuts: [
      { id: 'chapter', icon: '📖', title: '按章节刷题', desc: '按院校章节系统练习' },
      { id: 'knowledge', icon: '📌', title: '知识点合集', desc: '按核心知识点快速刷题' },
      { id: 'exam', icon: '📝', title: '考试中心', desc: '进入模拟考试与阶段测试' },
      { id: 'wrong', icon: '🔥', title: '高频错题本', desc: '回顾你和全站最易错题' }
    ],
    chapters: chapterList.map((chapter) => {
      const total = getChapterQuestions(chapter.id).length;
      const done = answeredInSchool.filter((item) => item.chapterId === chapter.id).length;
      const progress = total ? Math.round((done / total) * 100) : 0;
      return { ...chapter, chapterTitle: `第${chapter.num}章 ${chapter.title}`, questionCount: total, progress, progressText: `${done}/${total}题 · ${progress}%` };
    })
  };
}
function getStaffDashboard() {
  const staff = getStaffAccountById(userSession.staffId);
  if (!staff && userSession.userType !== 'admin') {
    return {
      mode: 'staff',
      roleLabel: '教师',
      profileName: userSession.nickname,
      overviewCards: [],
      shortcuts: [],
      todoList: [],
      teacherDirectory: getTeacherDirectory()
    };
  }
  const myThreads = userSession.userType === 'admin'
    ? qaThreads
    : qaThreads.filter((thread) => thread.assignedTeacherId === userSession.staffId || (!thread.assignedTeacherId && (staff.schoolIds.includes('all') || staff.schoolIds.includes(thread.schoolId))));
  const resolvedThreads = myThreads.filter((thread) => thread.status === 'resolved');
  const ratingItems = resolvedThreads.filter((thread) => thread.rating && thread.rating.score);
  return {
    mode: 'staff',
    roleLabel: userSession.userType === 'admin' ? '管理员' : '教师',
    profileName: userSession.nickname,
    overviewCards: [
      { label: '待处理答疑', value: myThreads.filter((thread) => thread.status === 'pending').length, tone: 'orange' },
      { label: '处理中', value: myThreads.filter((thread) => thread.status === 'processing').length, tone: 'blue' },
      { label: '已解决', value: resolvedThreads.length, tone: 'green' },
      { label: '满意度', value: ratingItems.length ? `${Math.round((ratingItems.reduce((sum, item) => sum + item.rating.score, 0) / (ratingItems.length * 5)) * 100)}%` : '--', tone: 'dark' }
    ],
    shortcuts: [
      { id: 'qa-manage', icon: '🧭', title: '答疑管理', desc: '查看待分配与处理中工单' },
      { id: 'discussion-review', icon: '💬', title: '讨论回复', desc: '对讨论区与笔记做官方答复' },
      { id: 'team-performance', icon: '📈', title: '教师绩效', desc: '查看处理量、评分与转单情况' }
    ],
    todoList: myThreads.slice(0, 4).map((thread) => decorateQaThread(thread)),
    teacherDirectory: getTeacherDirectory()
  };
}
function getHomeDashboard() {
  syncIdentityProfile();
  return userSession.userType === 'student' ? getStudentDashboard() : getStaffDashboard();
}
function getDiscussionPageData(options) {
  const safeOptions = options || {};
  if (userSession.userType === 'student') {
    const filterType = safeOptions.filterType || 'all';
    const filterValue = safeOptions.filterValue || '';
    const noteFeed = notes.map((item) => decorateDiscussionItem({
      id: item.id,
      schoolId: item.schoolId,
      schoolName: item.schoolName,
      chapterId: item.chapterId,
      chapterTitle: item.chapterTitle,
      title: item.type === 'note' ? '题目笔记' : '题目评论',
      content: item.content,
      author: item.author,
      likesCount: item.likesCount,
      repliesCount: item.repliesCount,
      createdAt: item.createdAt,
      questionStem: item.questionStem,
      images: item.images || []
    }));
    const posts = discussionPosts.map((item) => decorateDiscussionItem(item)).concat(noteFeed).filter((item) => {
      if (filterType === 'school' && filterValue && filterValue !== 'all') return item.schoolId === filterValue;
      if (filterType === 'chapter' && filterValue) return item.chapterId === filterValue;
      return true;
    });
    return {
      mode: 'student',
      filterTabs: [{ id: 'all', text: '全部' }, { id: 'school', text: '按院校' }, { id: 'chapter', text: '按章节' }],
      schoolOptions: [{ id: 'all', text: '全部院校' }].concat(schools.map((item) => ({ id: item.id, text: item.shortName }))),
      chapterOptions: (chaptersBySchool[getCurrentSchool().id] || []).map((item) => ({ id: item.id, text: `第${item.num}章` })),
      posts,
      qaPosts: qaThreads.filter((thread) => thread.creatorId === userSession.userId).map((thread) => decorateQaThread(thread))
    };
  }
  const status = safeOptions.status || 'all';
  const schoolId = safeOptions.schoolId || 'all';
  const assigneeId = safeOptions.assigneeId || 'all';
  const admin = getAdminAccount();
  return {
    mode: 'staff',
    overviewCards: getStaffDashboard().overviewCards,
    statusOptions: [{ id: 'all', text: '全部状态' }, { id: 'pending', text: '待处理' }, { id: 'processing', text: '处理中' }, { id: 'resolved', text: '已解决' }],
    schoolOptions: [{ id: 'all', text: '全部院校' }].concat(schools.map((item) => ({ id: item.id, text: item.shortName }))),
    assigneeOptions: [{ id: 'all', text: '全部处理人' }]
      .concat(getTeacherDirectory().map((item) => ({ id: item.id, text: item.name })))
      .concat(admin ? [{ id: admin.id, text: admin.name }] : []),
    threads: qaThreads.filter((thread) => {
      if (status !== 'all' && thread.status !== status) return false;
      if (schoolId !== 'all' && thread.schoolId !== schoolId) return false;
      if (assigneeId !== 'all' && thread.assignedTeacherId !== assigneeId) return false;
      return true;
    }).map((thread) => decorateQaThread(thread))
  };
}
function getDiscussionFeed(filterType, filterValue) {
  return getDiscussionPageData({ filterType, filterValue });
}
function addDiscussionPost(content, schoolId, images) {
  if (!content.trim()) return null;
  const school = schoolId && schoolId !== 'all' ? findSchool(schoolId) : null;
  const entry = {
    id: `post-${Date.now()}`,
    schoolId: school ? school.id : 'all',
    schoolName: school ? school.name : '公共讨论',
    chapterId: '',
    chapterTitle: '',
    title: '新的备考讨论',
    content: content.trim(),
    creatorId: userSession.userId,
    author: userSession.nickname,
    likesCount: 0,
    repliesCount: 0,
    createdAt: '刚刚',
    images: images || []
  };
  discussionPosts.unshift(entry);
  return entry;
}
function addQaPost(payload) {
  const content = (payload.content || '').trim();
  if (!content) return null;
  const school = payload.schoolId && payload.schoolId !== 'all' ? findSchool(payload.schoolId) : null;
  const entry = {
    id: `qa-${Date.now()}`,
    qaType: payload.qaType || 'question',
    title: payload.title || (payload.qaType === 'feedback' ? '反馈答疑' : '题目答疑'),
    content,
    author: userSession.nickname,
    creatorId: userSession.userId,
    schoolId: school ? school.id : 'all',
    schoolName: school ? school.name : '反馈中心',
    chapterId: payload.chapterId || '',
    chapterTitle: payload.chapterTitle || '',
    questionId: payload.questionId || '',
    questionStem: payload.questionStem || '',
    createdAt: '刚刚',
    updatedAt: '刚刚',
    images: payload.images || [],
    priority: payload.qaType === 'feedback' ? 'medium' : 'high',
    status: 'pending',
    assignedTeacherId: '',
    transfers: [],
    rating: null,
    messages: [
      {
        id: `qa-${Date.now()}-m1`,
        senderRole: 'student',
        senderName: userSession.nickname,
        content,
        createdAt: '刚刚',
        type: 'question',
        images: payload.images || []
      }
    ]
  };
  updateThreadDerivedFields(entry);
  qaThreads.unshift(entry);
  return entry;
}
function getExamCenterData() {
  const school = getCurrentSchool();
  return {
    school,
    intro: '进入考试模式后，将按模拟卷独立记录作答进度与得分。',
    exams: examDefinitions.filter((item) => item.schoolId === school.id).map((item) => {
      const record = examRecords[getExamRecordKey(item.id)];
      return {
        ...item,
        statusText: !record ? '未开始' : (record.status === 'submitted' ? '已交卷' : '进行中'),
        scoreText: record && record.status === 'submitted' ? `${record.objectiveScore}/${item.totalScore}` : '待作答'
      };
    })
  };
}
function startExamSession(examId) {
  const exam = getExamDefinition(examId);
  if (!exam) return { success: false, message: '未找到对应试卷' };
  const key = getExamRecordKey(examId);
  if (!examRecords[key] || examRecords[key].status === 'submitted') {
    examRecords[key] = {
      examId,
      status: 'in_progress',
      startedAt: '刚刚',
      answers: {},
      objectiveScore: 0,
      submittedAt: ''
    };
  }
  userSession.activeExamId = examId;
  userSession.activeExamStartedAt = examRecords[key].startedAt;
  saveStorage();
  return { success: true, examId };
}
function getExamRoomData(examId) {
  const exam = getExamDefinition(examId);
  if (!exam) return null;
  const key = getExamRecordKey(examId);
  if (!examRecords[key]) startExamSession(examId);
  const record = examRecords[key];
  const questions = buildExamQuestionsForSchool(exam.schoolId).map((item, index) => ({
    id: item.id,
    index,
    stem: item.stem,
    options: item.options.map((text, optionIndex) => ({ index: optionIndex, label: optionLabel(optionIndex), text })),
    selectedIndex: typeof record.answers[item.id] === 'number' ? record.answers[item.id] : -1,
    correctIndex: item.correctIndex
  }));
  return {
    exam,
    record: clone(record),
    timeText: `${exam.durationMinutes} 分钟`,
    answerSheet: questions.map((item) => ({ id: item.id, index: item.index + 1, answered: item.selectedIndex > -1 })),
    questions
  };
}
function saveExamAnswer(examId, questionId, selectedIndex) {
  const key = getExamRecordKey(examId);
  if (!examRecords[key]) startExamSession(examId);
  examRecords[key].answers[questionId] = selectedIndex;
  return getExamRoomData(examId);
}
function submitExamSession(examId) {
  const exam = getExamDefinition(examId);
  const key = getExamRecordKey(examId);
  if (!exam || !examRecords[key]) return null;
  const questions = buildExamQuestionsForSchool(exam.schoolId);
  const correctCount = questions.filter((item) => examRecords[key].answers[item.id] === item.correctIndex).length;
  examRecords[key].status = 'submitted';
  examRecords[key].objectiveScore = correctCount * 10;
  examRecords[key].submittedAt = '刚刚';
  userSession.activeExamId = '';
  userSession.activeExamStartedAt = '';
  saveStorage();
  return {
    examTitle: exam.title,
    objectiveScore: examRecords[key].objectiveScore,
    totalScore: exam.totalScore,
    accuracyRate: questions.length ? Math.round((correctCount / questions.length) * 100) : 0,
    subjectiveNotice: '主观题批改、导出与成绩归档需接后端后启用。'
  };
}
function findQaThread(threadId) {
  return qaThreads.find((item) => item.id === threadId) || null;
}
function findDiscussionSource(id) {
  const post = discussionPosts.find((item) => item.id === id);
  if (post) return { sourceType: 'post', source: post };
  const note = notes.find((item) => item.id === id);
  if (note) {
    return {
      sourceType: 'note',
      source: {
        id: note.id,
        title: note.type === 'note' ? '题目笔记' : '题目评论',
        content: note.content,
        author: note.author,
        schoolId: note.schoolId,
        schoolName: note.schoolName,
        chapterId: note.chapterId,
        chapterTitle: note.chapterTitle,
        questionStem: note.questionStem,
        images: note.images || [],
        createdAt: note.createdAt
      }
    };
  }
  return null;
}
function getThreadDetail(kind, id) {
  if (kind === 'discussion') {
    const payload = findDiscussionSource(id);
    if (!payload) return null;
    return {
      kind,
      ...decorateDiscussionItem(payload.source),
      messages: clone(discussionReplies[id] || []),
      actions: {
        canReply: userSession.userType !== 'student'
      },
      teacherOptions: getTeacherDirectory()
    };
  }
  const thread = findQaThread(id);
  if (!thread) return null;
  const admin = getAdminAccount();
  updateThreadDerivedFields(thread);
  return {
    kind: 'qa',
    ...decorateQaThread(thread),
    messages: clone(thread.messages),
    teacherOptions: getTeacherDirectory(),
    actions: {
      canAssign: userSession.userType === 'admin' && thread.status !== 'resolved',
      canAskTiger: userSession.userType === 'teacher' && thread.status !== 'resolved' && admin && thread.assignedTeacherId !== admin.id,
      canReply: userSession.userType !== 'student' && thread.status !== 'resolved',
      canFollowUp: userSession.userType === 'student' && thread.creatorId === userSession.userId,
      canRate: userSession.userType === 'student' && thread.creatorId === userSession.userId && thread.status === 'resolved' && !thread.rating
    }
  };
}
function assignQaThread(threadId, teacherId) {
  const thread = findQaThread(threadId);
  const teacher = getStaffAccountById(teacherId);
  if (!thread || !teacher || teacher.role !== 'teacher') return null;
  thread.assignedTeacherId = teacherId;
  thread.status = 'processing';
  thread.updatedAt = '刚刚';
  updateThreadDerivedFields(thread);
  return decorateQaThread(thread);
}
function askAdminHelp(threadId) {
  const thread = findQaThread(threadId);
  const admin = getAdminAccount();
  if (!thread || !admin || thread.assignedTeacherId === admin.id) return null;
  thread.transfers.push({
    fromTeacherId: thread.assignedTeacherId,
    toTeacherId: admin.id,
    reason: '求助虎哥',
    createdAt: '刚刚'
  });
  thread.assignedTeacherId = admin.id;
  thread.status = 'processing';
  thread.updatedAt = '刚刚';
  thread.messages.push({
    id: `${thread.id}-help-${Date.now()}`,
    senderRole: 'system',
    senderName: '系统',
    content: `${userSession.nickname} 发起“求助虎哥”，已转交 ${admin.name} 跟进。`,
    createdAt: '刚刚',
    type: 'system',
    images: []
  });
  updateThreadDerivedFields(thread);
  return getThreadDetail('qa', threadId);
}
function replyToThread(payload) {
  const content = String(payload.content || '').trim();
  if (!content) return null;
  if (payload.kind === 'discussion') {
    if (!discussionReplies[payload.id]) discussionReplies[payload.id] = [];
    discussionReplies[payload.id].push({
      id: `${payload.id}-reply-${Date.now()}`,
      senderRole: userSession.userType,
      senderName: userSession.nickname,
      content,
      createdAt: '刚刚',
      isOfficial: userSession.userType !== 'student',
      images: payload.images || []
    });
    return getThreadDetail('discussion', payload.id);
  }
  const thread = findQaThread(payload.id);
  if (!thread) return null;
  thread.messages.push({
    id: `${thread.id}-reply-${Date.now()}`,
    senderRole: userSession.userType,
    senderName: userSession.nickname,
    content,
    createdAt: '刚刚',
    type: 'reply',
    images: payload.images || []
  });
  thread.status = payload.nextStatus || 'processing';
  thread.updatedAt = '刚刚';
  updateThreadDerivedFields(thread);
  return getThreadDetail('qa', payload.id);
}
function followUpThread(threadId, content, images) {
  const thread = findQaThread(threadId);
  if (!thread || !String(content || '').trim()) return null;
  thread.messages.push({
    id: `${thread.id}-follow-${Date.now()}`,
    senderRole: 'student',
    senderName: userSession.nickname,
    content: String(content).trim(),
    createdAt: '刚刚',
    type: 'followup',
    images: images || []
  });
  thread.status = 'processing';
  thread.updatedAt = '刚刚';
  updateThreadDerivedFields(thread);
  return getThreadDetail('qa', threadId);
}
function rateThreadReply(threadId, score, comment) {
  const thread = findQaThread(threadId);
  if (!thread) return null;
  thread.rating = {
    score,
    comment: String(comment || '').trim(),
    createdAt: '刚刚'
  };
  thread.updatedAt = '刚刚';
  updateThreadDerivedFields(thread);
  return getThreadDetail('qa', threadId);
}
function closeThread(threadId) {
  const thread = findQaThread(threadId);
  if (!thread) return null;
  thread.status = 'resolved';
  thread.updatedAt = '刚刚';
  updateThreadDerivedFields(thread);
  return getThreadDetail('qa', threadId);
}
function getProfileData() {
  syncIdentityProfile();
  if (userSession.userType === 'student') {
    const stats = getUserStats();
    const wrongBook = Object.values(answerRecords).filter((item) => !item.isCorrect);
    return {
      userType: 'student',
      nickname: userSession.nickname,
      avatarText: userSession.avatarText,
      avatarUrl: userSession.avatarUrl,
      roleTitle: userSession.roleTitle,
      rawPhone: userSession.phone,
      phone: userSession.phone || '未绑定手机号',
      isPhoneBound: Boolean(userSession.phone),
      isVip: userSession.vipStatus === 'active',
      vipLabel: userSession.vipStatus === 'active' ? 'VIP' : '未购买',
      vipText: userSession.vipStatus === 'active' ? `已购买 · 有效期至 ${userSession.vipExpireTime}` : '未购买 · 公开演示版未接入支付',
      selectedSchoolName: getCurrentSchool().name,
      purchaseTime: userSession.purchaseTime || '待同步订单时间',
      orderNo: userSession.orderNo,
      orderImportDir: ORDER_IMPORT_DIR,
      purchaseUrl: PURCHASE_URL,
      stats: { answeredCount: stats.totalQuestions, accuracyRate: stats.accuracyRate, noteCount: stats.noteCount },
      myNotes: notes.filter((item) => item.creatorId === userSession.userId || item.author === userSession.nickname).map((item) => ({ ...item, typeLabel: item.type === 'note' ? '笔记' : '评论' })),
      wrongBook,
      practiceRecords: Object.keys(answerRecords).length,
      menus: [
        { id: 'account-order', title: '账号与订单', desc: userSession.orderNo ? `已绑定 ${userSession.orderNo}` : '查看手机号、订单与 VIP 状态' },
        { id: 'switch-school', title: '切换院校', desc: `当前：${getCurrentSchool().name}` },
        { id: 'exam-center', title: '考试中心', desc: '查看模拟卷、成绩与阶段测试' },
        { id: 'qa-center', title: '我的答疑', desc: `${qaThreads.filter((item) => item.creatorId === userSession.userId).length} 条记录` },
        { id: 'settings', title: '设置', desc: '账号安全、协议、隐私政策' },
        { id: 'contact', title: '联系客服', desc: '处理题目反馈和订单咨询' }
      ]
    };
  }
  const dashboard = getStaffDashboard();
  const myThreads = dashboard.todoList;
  const currentTeacher = getTeacherDirectory().find((item) => item.name === userSession.nickname);
  const overviewCards = dashboard.overviewCards || [];
  return {
    userType: userSession.userType,
    nickname: userSession.nickname,
    avatarText: userSession.avatarText,
    avatarUrl: userSession.avatarUrl,
    roleTitle: userSession.roleTitle,
    loginName: userSession.loginName,
    schoolText: userSession.userType === 'admin' ? '全部院校' : (currentTeacher ? currentTeacher.schoolText : '待配置'),
    stats: {
      answeredCount: overviewCards[0] ? overviewCards[0].value : 0,
      accuracyRate: overviewCards[3] && overviewCards[3].value !== '--' ? Number(String(overviewCards[3].value).replace('%', '')) : 0,
      noteCount: myThreads.length
    },
    vipLabel: dashboard.roleLabel,
    vipText: '内部账号登录',
    menus: [
      { id: 'qa-center', title: '答疑管理', desc: '分配、回复、转单和结单' },
      { id: 'discussion-review', title: '讨论回复', desc: '处理讨论区与笔记官方回复' },
      { id: 'team-performance', title: '绩效概览', desc: '查看处理量、评分与转单情况' },
      { id: 'settings', title: '设置', desc: '账号安全、退出登录与联系客服' }
    ],
    assignedThreads: myThreads,
    teacherDirectory: dashboard.teacherDirectory
  };
}
function updateUserProfile(payload) {
  if (userSession.userType !== 'student') {
    return { success: false, message: '当前账号暂不支持修改昵称和头像' };
  }
  const nickname = String(payload.nickname || '').trim();
  if (!nickname) {
    return { success: false, message: '昵称不能为空' };
  }
  const previousNickname = userSession.nickname;
  userSession.nickname = nickname.slice(0, 12);
  userSession.avatarText = userSession.nickname.slice(0, 1) || '学';
  if (payload.avatarUrl !== undefined) {
    userSession.avatarUrl = payload.avatarUrl || '';
  }
  notes.forEach((item) => {
    if (item.creatorId === userSession.userId || item.author === previousNickname) {
      item.author = userSession.nickname;
      item.creatorId = userSession.userId;
    }
  });
  discussionPosts.forEach((item) => {
    if (item.creatorId === userSession.userId || item.author === previousNickname) {
      item.author = userSession.nickname;
      item.creatorId = userSession.userId;
    }
  });
  qaThreads.forEach((thread) => {
    if (thread.creatorId === userSession.userId || thread.author === previousNickname) {
      thread.author = userSession.nickname;
      thread.creatorId = userSession.userId;
    }
    thread.messages.forEach((message) => {
      if (message.senderRole === 'student' && message.senderName === previousNickname) {
        message.senderName = userSession.nickname;
      }
    });
  });
  saveStorage();
  return { success: true, message: '个人资料已更新' };
}

module.exports = {
  FREE_LIMIT_PER_CHAPTER,
  ORDER_IMPORT_DIR,
  PURCHASE_URL,
  STAFF_LOGIN_HINT,
  addDiscussionPost,
  addQaPost,
  addQuestionNote,
  askAdminHelp,
  assignQaThread,
  bindPhone,
  closeThread,
  followUpThread,
  getChapterPageData,
  getCurrentSchool,
  getDiscussionFeed,
  getDiscussionPageData,
  getExamCenterData,
  getExamRoomData,
  getHomeBanners,
  getHomeDashboard,
  getLoginState,
  getProfileData,
  getQuestionDetail,
  getSchools,
  getThreadDetail,
  getTeacherDirectory,
  loginWithSchool,
  loginWithStaff,
  logoutUser,
  rateThreadReply,
  replyToThread,
  saveExamAnswer,
  startExamSession,
  submitAnswer,
  submitExamSession,
  switchSchool,
  updateUserProfile,
  verifyOrder
};
