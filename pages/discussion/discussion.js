const { addDiscussionPost, addQaPost, getDiscussionPageData, getCurrentSchool } = require('../../utils/appStore');

Page({
  data: {
    feed: null,
    draft: '',
    draftImages: [],
    qaDraft: '',
    qaTitle: '',
    filterType: 'all',
    schoolFilter: 'all',
    chapterFilter: '',
    activeTab: 'discussion',
    qaType: 'question',
    qaImages: [],
    linkedQuestionId: '',
    linkedQuestionStem: '',
    staffStatus: 'all',
    staffSchool: 'all',
    staffAssignee: 'all'
  },

  onLoad(options) {
    if (options && options.tab === 'qa') {
      this.setData({
        activeTab: 'qa',
        linkedQuestionId: options.questionId || '',
        linkedQuestionStem: options.questionStem ? decodeURIComponent(options.questionStem) : '',
        qaType: options.qaType || 'question'
      });
    }
  },

  onShow() {
    this.refreshFeed();
  },

  refreshFeed() {
    this.setData({
      feed: getDiscussionPageData({
        filterType: this.data.filterType,
        filterValue: this.currentFilterValue(),
        status: this.data.staffStatus,
        schoolId: this.data.staffSchool,
        assigneeId: this.data.staffAssignee
      })
    });
  },

  currentFilterValue() {
    if (this.data.filterType === 'school') return this.data.schoolFilter;
    if (this.data.filterType === 'chapter') return this.data.chapterFilter;
    return '';
  },

  switchMainTab(event) {
    if (this.data.feed && this.data.feed.mode !== 'student') return;
    this.setData({ activeTab: event.currentTarget.dataset.id });
  },

  switchFilter(event) {
    const filterType = event.currentTarget.dataset.id;
    const school = getCurrentSchool();
    this.setData({
      filterType,
      schoolFilter: filterType === 'school' ? school.id : this.data.schoolFilter,
      chapterFilter: filterType === 'chapter' && this.data.feed && this.data.feed.chapterOptions.length ? this.data.feed.chapterOptions[0].id : this.data.chapterFilter
    });
    this.refreshFeed();
  },

  changeSchoolFilter(event) {
    const option = this.data.feed.schoolOptions[Number(event.detail.value)];
    this.setData({ schoolFilter: option.id });
    this.refreshFeed();
  },

  changeChapterFilter(event) {
    const option = this.data.feed.chapterOptions[Number(event.detail.value)];
    this.setData({ chapterFilter: option.id });
    this.refreshFeed();
  },

  changeStaffStatus(event) {
    const option = this.data.feed.statusOptions[Number(event.detail.value)];
    this.setData({ staffStatus: option.id });
    this.refreshFeed();
  },

  changeStaffSchool(event) {
    const option = this.data.feed.schoolOptions[Number(event.detail.value)];
    this.setData({ staffSchool: option.id });
    this.refreshFeed();
  },

  changeStaffAssignee(event) {
    const option = this.data.feed.assigneeOptions[Number(event.detail.value)];
    this.setData({ staffAssignee: option.id });
    this.refreshFeed();
  },

  onDraftInput(event) {
    this.setData({ draft: event.detail.value });
  },

  submitPost() {
    const targetSchool = this.data.filterType === 'school' ? this.data.schoolFilter : 'all';
    const result = addDiscussionPost(this.data.draft, targetSchool, this.data.draftImages);
    if (!result) {
      wx.showToast({ title: '先输入内容再发布', icon: 'none' });
      return;
    }
    this.setData({ draft: '', draftImages: [] });
    this.refreshFeed();
    wx.showToast({ title: '发布成功', icon: 'success' });
  },

  switchQaType(event) {
    this.setData({ qaType: event.currentTarget.dataset.type });
  },

  onQaTitleInput(event) {
    this.setData({ qaTitle: event.detail.value });
  },

  onQaDraftInput(event) {
    this.setData({ qaDraft: event.detail.value });
  },

  chooseImages(event) {
    const field = event.currentTarget.dataset.field;
    wx.chooseImage({
      count: 3,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const current = this.data[field] || [];
        this.setData({ [field]: current.concat(res.tempFilePaths).slice(0, 3) });
      }
    });
  },

  removeImage(event) {
    const field = event.currentTarget.dataset.field;
    const index = Number(event.currentTarget.dataset.index);
    const nextImages = (this.data[field] || []).slice();
    nextImages.splice(index, 1);
    this.setData({ [field]: nextImages });
  },

  submitQa() {
    const school = getCurrentSchool();
    const result = addQaPost({
      qaType: this.data.qaType,
      title: this.data.qaTitle || (this.data.qaType === 'feedback' ? '反馈答疑' : '题目答疑'),
      content: this.data.qaDraft,
      schoolId: school.id,
      questionId: this.data.linkedQuestionId,
      questionStem: this.data.linkedQuestionStem,
      images: this.data.qaImages
    });
    if (!result) {
      wx.showToast({ title: '先填写答疑内容', icon: 'none' });
      return;
    }
    this.setData({ qaTitle: '', qaDraft: '', qaImages: [], linkedQuestionId: '', linkedQuestionStem: '' });
    this.refreshFeed();
    wx.showToast({ title: '答疑已提交', icon: 'success' });
  },

  openThread(event) {
    const { id, kind } = event.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/qa-detail/qa-detail?kind=${kind || 'qa'}&id=${id}` });
  }
});
