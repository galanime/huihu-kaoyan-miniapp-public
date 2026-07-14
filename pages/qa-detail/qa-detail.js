const {
  assignQaThread,
  askAdminHelp,
  followUpThread,
  getThreadDetail,
  rateThreadReply,
  replyToThread
} = require('../../utils/appStore');

Page({
  data: {
    detail: null,
    replyDraft: '',
    followUpDraft: '',
    ratingComment: '',
    selectedTeacherId: '',
    selectedTeacherName: '',
    selectedTeacherIndex: -1,
    selectedTeacherPickerValue: 0,
    selectedTeacherButtonText: '请先选择老师',
    displayStatusText: '',
    replyActionText: '发送回复',
    replyHintText: '',
    ratingScore: 5,
    ratingOptions: [1, 2, 3, 4, 5],
    replyImages: [],
    followUpImages: [],
    messageFeed: []
  },

  onLoad(options) {
    this.kind = options.kind || 'qa';
    this.threadId = options.id;
  },

  onShow() {
    this.refreshPage();
  },

  refreshPage() {
    const detail = getThreadDetail(this.kind, this.threadId);
    if (!detail) {
      this.setData({ detail: null, messageFeed: [] });
      return;
    }
    const teacherOptions = detail && detail.teacherOptions ? detail.teacherOptions : [];
    const selectedTeacherIndex = teacherOptions.findIndex((item) => item.id === detail.assignedTeacherId);
    const messageFeed = this.buildMessageFeed(detail);
    this.setData({
      detail,
      selectedTeacherId: selectedTeacherIndex >= 0 ? teacherOptions[selectedTeacherIndex].id : '',
      selectedTeacherName: selectedTeacherIndex >= 0 ? teacherOptions[selectedTeacherIndex].name : '请选择老师',
      selectedTeacherIndex,
      selectedTeacherPickerValue: selectedTeacherIndex >= 0 ? selectedTeacherIndex : 0,
      selectedTeacherButtonText: selectedTeacherIndex >= 0 ? `分配给${teacherOptions[selectedTeacherIndex].name}` : '请先选择老师',
      displayStatusText: detail.statusText || '讨论详情',
      replyActionText: detail.kind === 'qa' ? '发送回复并结单' : '发送官方回复',
      replyHintText: detail.kind === 'qa' ? '当前阶段采用直接结单方案：老师提交回复后自动标记为已解决，无需雪山灰虎二次审核。' : '讨论区官方回复会直接公开展示，不涉及结单。',
      messageFeed
    });
  },

  buildMessageFeed(detail) {
    if (!detail || !detail.messages) return [];
    return detail.messages.map((item) => ({
      ...item,
      roleText: item.senderRole === 'student'
        ? '学员'
        : (item.senderRole === 'teacher' ? '老师答疑' : (item.senderRole === 'admin' ? '灰虎考研' : '系统提示')),
      expertBadge: item.senderName === '张学长' ? 'VIP金牌答疑' : (item.senderName === '雪山灰虎' ? '官方主理人' : ''),
      isFeaturedExpert: item.senderName === '张学长',
      isBlackGoldExpert: item.senderName === '雪山灰虎',
      bubbleClass: item.senderRole === 'student'
        ? 'is-student'
        : (item.senderRole === 'system' ? 'is-system' : (item.senderName === '张学长' ? 'is-staff is-featured' : (item.senderName === '雪山灰虎' ? 'is-staff is-blackgold' : 'is-staff'))),
      avatarText: item.senderName ? item.senderName.slice(0, 1) : '答'
    }));
  },

  onReplyInput(event) {
    this.setData({ replyDraft: event.detail.value });
  },

  onFollowUpInput(event) {
    this.setData({ followUpDraft: event.detail.value });
  },

  onRatingCommentInput(event) {
    this.setData({ ratingComment: event.detail.value });
  },

  chooseImages(event) {
    const field = event.currentTarget.dataset.field;
    wx.chooseImage({
      count: 3,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          [field]: (this.data[field] || []).concat(res.tempFilePaths).slice(0, 3)
        });
      }
    });
  },

  removeImage(event) {
    const field = event.currentTarget.dataset.field;
    const index = Number(event.currentTarget.dataset.index);
    const images = (this.data[field] || []).slice();
    images.splice(index, 1);
    this.setData({ [field]: images });
  },

  changeTeacher(event) {
    const option = this.data.detail.teacherOptions[Number(event.detail.value)];
    this.setData({
      selectedTeacherId: option.id,
      selectedTeacherName: option.name,
      selectedTeacherIndex: Number(event.detail.value),
      selectedTeacherPickerValue: Number(event.detail.value),
      selectedTeacherButtonText: `分配给${option.name}`
    });
  },

  pickRating(event) {
    this.setData({ ratingScore: Number(event.currentTarget.dataset.score) });
  },

  assignNow() {
    if (!this.data.selectedTeacherId) {
      wx.showToast({ title: '请先选择老师', icon: 'none' });
      return;
    }
    const result = assignQaThread(this.threadId, this.data.selectedTeacherId);
    if (!result) {
      wx.showToast({ title: '分配失败，请重新选择', icon: 'none' });
      return;
    }
    wx.showToast({ title: `已分配给${this.data.selectedTeacherName}`, icon: 'success' });
    this.refreshPage();
  },

  askTigerNow() {
    const result = askAdminHelp(this.threadId);
    if (!result) {
      wx.showToast({ title: '暂时无法求助虎哥', icon: 'none' });
      return;
    }
    wx.showToast({ title: '已求助虎哥', icon: 'success' });
    this.refreshPage();
  },

  submitReply() {
    const autoClose = this.kind === 'qa';
    const result = replyToThread({
      kind: this.kind,
      id: this.threadId,
      content: this.data.replyDraft,
      images: this.data.replyImages,
      nextStatus: autoClose ? 'resolved' : 'processing'
    });
    if (!result) {
      wx.showToast({ title: '请先输入回复内容', icon: 'none' });
      return;
    }
    this.setData({ replyDraft: '', replyImages: [] });
    wx.showToast({ title: autoClose ? '已回复并结单' : '回复已发送', icon: 'success' });
    this.refreshPage();
  },

  submitFollowUp() {
    const result = followUpThread(this.threadId, this.data.followUpDraft, this.data.followUpImages);
    if (!result) {
      wx.showToast({ title: '请先输入补充内容', icon: 'none' });
      return;
    }
    this.setData({ followUpDraft: '', followUpImages: [] });
    wx.showToast({ title: '补充已提交', icon: 'success' });
    this.refreshPage();
  },

  submitRating() {
    const result = rateThreadReply(this.threadId, this.data.ratingScore, this.data.ratingComment);
    if (!result) {
      wx.showToast({ title: '评分提交失败', icon: 'none' });
      return;
    }
    this.setData({ ratingComment: '' });
    wx.showToast({ title: '评分成功', icon: 'success' });
    this.refreshPage();
  }
});
