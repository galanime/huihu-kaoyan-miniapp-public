const schools = [
  { id: 'bupt', name: '北京邮电大学', shortName: '北邮', accent: '#1E64D6', intro: '通信、计算机、电子信息方向重点练习' },
  { id: 'bjtu', name: '北京交通大学', shortName: '北交', accent: '#0F8C74', intro: '计算机、软件、交通信息类真题示范' },
  { id: 'ustb', name: '北京科技大学', shortName: '北科', accent: '#E57A1F', intro: '数据结构、操作系统、网络基础练习' },
  { id: 'njupt', name: '南京邮电大学', shortName: '南邮', accent: '#A33FD9', intro: '通信原理、计网与计算机综合题库' }
];

const questionBank = {
  bupt: [
    { id: 'bupt-1', schoolId: 'bupt', stem: '在 OSI 七层模型中，负责端到端可靠传输的是哪一层？', options: ['物理层', '传输层', '网络层', '会话层'], correctIndex: 1, explanation: '端到端可靠传输、流量控制和差错恢复是传输层的典型职责。' },
    { id: 'bupt-2', schoolId: 'bupt', stem: '以下哪种数据结构最适合实现函数调用栈？', options: ['队列', '栈', '哈希表', '堆'], correctIndex: 1, explanation: '函数调用满足后进先出，因此最适合用栈结构实现。' },
    { id: 'bupt-3', schoolId: 'bupt', stem: 'IPv4 地址长度为多少位？', options: ['16 位', '32 位', '64 位', '128 位'], correctIndex: 1, explanation: 'IPv4 地址固定为 32 位，而 IPv6 为 128 位。' }
  ],
  bjtu: [
    { id: 'bjtu-1', schoolId: 'bjtu', stem: '快速排序在平均情况下的时间复杂度是？', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n^2)'], correctIndex: 2, explanation: '快速排序平均时间复杂度是 O(n log n)，最坏情况为 O(n^2)。' },
    { id: 'bjtu-2', schoolId: 'bjtu', stem: '数据库事务的 ACID 特性中，A 指的是什么？', options: ['原子性', '一致性', '隔离性', '持久性'], correctIndex: 0, explanation: 'A 对应 Atomicity，即事务要么全部成功，要么全部失败。' },
    { id: 'bjtu-3', schoolId: 'bjtu', stem: '在 TCP 三次握手中，第二次握手的标志位通常是？', options: ['ACK', 'SYN', 'FIN', 'SYN + ACK'], correctIndex: 3, explanation: '服务端返回 SYN + ACK，表示收到请求并同意建立连接。' }
  ],
  ustb: [
    { id: 'ustb-1', schoolId: 'ustb', stem: '二叉搜索树中序遍历后的结果通常是？', options: ['乱序', '从小到大有序', '从大到小有序', '层级顺序'], correctIndex: 1, explanation: '二叉搜索树中序遍历会得到从小到大的有序序列。' },
    { id: 'ustb-2', schoolId: 'ustb', stem: '死锁产生的必要条件中，不包含下面哪一项？', options: ['互斥', '请求与保持', '循环等待', '高速缓存'], correctIndex: 3, explanation: '高速缓存不是死锁的必要条件，其他三项加上不可剥夺才是。' },
    { id: 'ustb-3', schoolId: 'ustb', stem: '下面哪个协议工作在应用层？', options: ['HTTP', 'IP', 'ARP', 'ICMP'], correctIndex: 0, explanation: 'HTTP 属于应用层协议，IP、ARP、ICMP 不属于应用层。' }
  ],
  njupt: [
    { id: 'njupt-1', schoolId: 'njupt', stem: '若一个无向连通图有 n 个顶点，则其最小生成树包含多少条边？', options: ['n', 'n - 1', 'n + 1', '2n'], correctIndex: 1, explanation: '最小生成树连接全部 n 个顶点，边数固定为 n - 1。' },
    { id: 'njupt-2', schoolId: 'njupt', stem: '在计算机网络中，DNS 的主要作用是？', options: ['分配 IP 地址', '域名解析', '建立 TCP 连接', '加密传输'], correctIndex: 1, explanation: 'DNS 用于将域名解析为对应的 IP 地址。' },
    { id: 'njupt-3', schoolId: 'njupt', stem: '以下哪种排序算法是稳定排序？', options: ['选择排序', '快速排序', '归并排序', '堆排序'], correctIndex: 2, explanation: '归并排序是典型稳定排序，另外几个通常不稳定。' }
  ]
};

const userProfile = { avatarText: '研', nickname: '上岸冲刺计划', purchaseTime: '待同步订单时间', phone: '188****2026' };
const answerState = {};
const notes = [
  { id: 'note-1', questionId: 'bupt-1', schoolId: 'bupt', schoolName: '北京邮电大学', questionStem: '在 OSI 七层模型中，负责端到端可靠传输的是哪一层？', author: '上岸冲刺计划', content: '看到“端到端可靠传输”先想传输层，别被网络层混淆。', type: 'note', createdAt: '今天 09:20' }
];
const discussionPosts = [
  { id: 'post-1', schoolId: 'all', schoolName: '公共讨论', title: '北邮和南邮的计网题更偏基础还是综合？', content: '我感觉北邮更喜欢考基础概念辨析，南邮更喜欢结合场景提问。', author: '上岸冲刺计划', createdAt: '今天 08:45', source: 'discussion' }
];
const answerStats = {
  'bupt-1': { total: 128, correct: 89, wrongOptionCounts: [7, 0, 26, 6] },
  'bupt-2': { total: 96, correct: 76, wrongOptionCounts: [8, 0, 5, 7] },
  'bupt-3': { total: 143, correct: 110, wrongOptionCounts: [14, 0, 9, 10] },
  'bjtu-1': { total: 88, correct: 57, wrongOptionCounts: [4, 6, 0, 21] },
  'bjtu-2': { total: 102, correct: 71, wrongOptionCounts: [0, 10, 12, 9] },
  'bjtu-3': { total: 120, correct: 73, wrongOptionCounts: [11, 15, 7, 0] },
  'ustb-1': { total: 77, correct: 56, wrongOptionCounts: [5, 0, 9, 7] },
  'ustb-2': { total: 81, correct: 53, wrongOptionCounts: [9, 6, 7, 0] },
  'ustb-3': { total: 92, correct: 65, wrongOptionCounts: [0, 11, 10, 6] },
  'njupt-1': { total: 83, correct: 58, wrongOptionCounts: [8, 0, 10, 7] },
  'njupt-2': { total: 101, correct: 84, wrongOptionCounts: [6, 0, 5, 6] },
  'njupt-3': { total: 69, correct: 40, wrongOptionCounts: [9, 11, 0, 9] }
};

function optionLabel(index) { return ['A', 'B', 'C', 'D'][index] || ''; }
function findSchool(schoolId) { return schools.find((item) => item.id === schoolId); }
function allQuestions() { return Object.values(questionBank).flat(); }
function buildQuestionOptions(question, selectedIndex, correctIndex) {
  return question.options.map((text, index) => ({
    index,
    label: optionLabel(index),
    text,
    selected: selectedIndex === index,
    correct: correctIndex === index
  }));
}
function getHomeBanners() {
  return [
    { id: 'banner-1', title: '26 考研冲刺季', desc: '这里可以替换成你的招生信息、课程通知或上岸喜报。', image: 'https://dummyimage.com/1200x480/153d8a/ffffff&text=26+考研冲刺季' },
    { id: 'banner-2', title: '院校真题更新', desc: '支持放置滚动横幅图，展示题库更新、活动与公告。', image: 'https://dummyimage.com/1200x480/0d6d5b/ffffff&text=院校真题更新' },
    { id: 'banner-3', title: '高频错题解析', desc: '用轮播区展示名师解析、答题技巧和最新内容。', image: 'https://dummyimage.com/1200x480/b25c12/ffffff&text=高频错题解析' }
  ];
}
function getSchools() { return schools; }
function getQuestionsBySchool(schoolId) {
  const school = findSchool(schoolId);
  const questions = (questionBank[schoolId] || []).map((question, index) => {
    const userAnswer = answerState[question.id];
    const isCorrect = userAnswer ? userAnswer.selectedIndex === question.correctIndex : null;
    return {
      ...question,
      order: index + 1,
      answered: Boolean(userAnswer),
      isCorrect,
      statusText: userAnswer ? (isCorrect ? '已答对' : '已答错') : '未作答',
      statusClass: userAnswer ? (isCorrect ? 'is-right' : 'is-wrong') : 'is-pending'
    };
  });
  return { school, questions };
}
function getQuestionDetail(questionId) {
  const question = allQuestions().find((item) => item.id === questionId);
  if (!question) return null;
  const school = findSchool(question.schoolId);
  const userAnswer = answerState[questionId] || null;
  const stats = answerStats[questionId];
  const accuracy = stats.total ? `${Math.round((stats.correct / stats.total) * 100)}%` : '0%';
  const mostWrongCount = Math.max(...stats.wrongOptionCounts);
  const mostWrongIndex = mostWrongCount > 0 ? stats.wrongOptionCounts.indexOf(mostWrongCount) : -1;
  const selectedIndex = userAnswer ? userAnswer.selectedIndex : -1;
  const isRight = selectedIndex === question.correctIndex;
  return {
    ...question,
    school,
    userAnswer,
    optionItems: buildQuestionOptions(question, selectedIndex, question.correctIndex),
    selectedAnswerText: userAnswer ? `${optionLabel(selectedIndex)}. ${question.options[selectedIndex]}` : '',
    correctAnswerText: `${optionLabel(question.correctIndex)}. ${question.options[question.correctIndex]}`,
    resultText: userAnswer ? (isRight ? '正确' : '错误') : '',
    resultClass: userAnswer ? (isRight ? 'is-right-text' : 'is-wrong-text') : '',
    stats: { accuracy, total: stats.total, correct: stats.correct, mostWrongOption: mostWrongIndex >= 0 ? { label: optionLabel(mostWrongIndex), text: question.options[mostWrongIndex], count: mostWrongCount } : null },
    comments: notes.filter((item) => item.questionId === questionId).map((item) => ({
      ...item,
      typeLabel: item.type === 'note' ? '笔记' : '评论'
    }))
  };
}
function submitAnswer(questionId, selectedIndex) {
  const question = allQuestions().find((item) => item.id === questionId);
  if (!question) return null;
  const previous = answerState[questionId];
  const stats = answerStats[questionId];
  const isCorrect = selectedIndex === question.correctIndex;
  if (!previous) {
    stats.total += 1;
    if (isCorrect) stats.correct += 1;
    else stats.wrongOptionCounts[selectedIndex] += 1;
  } else {
    const wasCorrect = previous.selectedIndex === question.correctIndex;
    if (wasCorrect && !isCorrect) {
      stats.correct -= 1;
      stats.wrongOptionCounts[selectedIndex] += 1;
    }
    if (!wasCorrect && isCorrect) {
      stats.correct += 1;
      stats.wrongOptionCounts[previous.selectedIndex] = Math.max(0, stats.wrongOptionCounts[previous.selectedIndex] - 1);
    }
    if (!wasCorrect && !isCorrect && previous.selectedIndex !== selectedIndex) {
      stats.wrongOptionCounts[previous.selectedIndex] = Math.max(0, stats.wrongOptionCounts[previous.selectedIndex] - 1);
      stats.wrongOptionCounts[selectedIndex] += 1;
    }
  }
  answerState[questionId] = { selectedIndex, submittedAt: '刚刚' };
  return getQuestionDetail(questionId);
}
function addQuestionNote(questionId, content, type) {
  const question = allQuestions().find((item) => item.id === questionId);
  if (!question || !content.trim()) return null;
  const school = findSchool(question.schoolId);
  const entry = { id: `note-${Date.now()}`, questionId, schoolId: school.id, schoolName: school.name, questionStem: question.stem, author: userProfile.nickname, content: content.trim(), type, createdAt: '刚刚' };
  notes.unshift(entry);
  return entry;
}
function getDiscussionFeed() {
  const questionFeed = notes.map((item) => ({ id: item.id, schoolId: item.schoolId, schoolName: item.schoolName, title: item.type === 'note' ? '题目笔记' : '题目评论', content: item.content, author: item.author, createdAt: item.createdAt, source: item.type, questionId: item.questionId, questionStem: item.questionStem }));
  return [...discussionPosts, ...questionFeed];
}
function addDiscussionPost(content) {
  if (!content.trim()) return null;
  const post = { id: `post-${Date.now()}`, schoolId: 'all', schoolName: '公共讨论', title: '新讨论', content: content.trim(), author: userProfile.nickname, createdAt: '刚刚', source: 'discussion' };
  discussionPosts.unshift(post);
  return post;
}
function getUserProfile() {
  return {
    ...userProfile,
    answeredCount: Object.keys(answerState).length,
    myNotes: notes.map((item) => ({
      ...item,
      typeLabel: item.type === 'note' ? '笔记' : '评论'
    }))
  };
}

module.exports = { addDiscussionPost, addQuestionNote, getDiscussionFeed, getHomeBanners, getQuestionDetail, getQuestionsBySchool, getSchools, getUserProfile, submitAnswer };
