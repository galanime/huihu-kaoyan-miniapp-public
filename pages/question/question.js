const { getQuestionDetail, submitAnswer, addQuestionNote } = require('../../utils/appStore');

Page({
  data: {
    question: null,
    displayOptions: [],
    selectedIndex: -1,
    noteDraft: '',
    commentDraft: '',
    noteImages: [],
    commentImages: []
  },

  onLoad(options) {
    this.questionId = options.id;
    this.refreshPage();
  },

  refreshPage() {
    const question = getQuestionDetail(this.questionId);
    const selectedIndex = question && question.result
      ? question.optionItems.findIndex((item) => item.selected)
      : -1;
    this.setData({
      question,
      selectedIndex,
      displayOptions: this.buildDisplayOptions(question, selectedIndex)
    });
  },

  buildDisplayOptions(question, selectedIndex) {
    if (!question || !question.optionItems) return [];
    return question.optionItems.map((item) => ({
      ...item,
      selected: item.index === selectedIndex
    }));
  },

  selectOption(event) {
    const selectedIndex = Number(event.currentTarget.dataset.index);
    this.setData({
      selectedIndex,
      displayOptions: this.buildDisplayOptions(this.data.question, selectedIndex)
    });
  },

  submitCurrentAnswer() {
    if (this.data.selectedIndex < 0) {
      wx.showToast({ title: '请先选择答案', icon: 'none' });
      return;
    }
    const question = submitAnswer(this.questionId, this.data.selectedIndex);
    this.setData({
      question,
      displayOptions: this.buildDisplayOptions(question, this.data.selectedIndex)
    });
    wx.showToast({ title: '提交成功', icon: 'success' });
  },

  onNoteInput(event) {
    this.setData({ noteDraft: event.detail.value });
  },

  onCommentInput(event) {
    this.setData({ commentDraft: event.detail.value });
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

  saveNote() {
    const result = addQuestionNote(this.questionId, this.data.noteDraft, 'note', this.data.noteImages);
    if (!result) {
      wx.showToast({ title: '会员可使用带图笔记功能', icon: 'none' });
      return;
    }
    this.setData({ noteDraft: '', noteImages: [] });
    this.refreshPage();
    wx.showToast({ title: '笔记已保存', icon: 'success' });
  },

  saveComment() {
    const result = addQuestionNote(this.questionId, this.data.commentDraft, 'comment', this.data.commentImages);
    if (!result) {
      wx.showToast({ title: '会员可使用评论功能', icon: 'none' });
      return;
    }
    this.setData({ commentDraft: '', commentImages: [] });
    this.refreshPage();
    wx.showToast({ title: '评论已发布', icon: 'success' });
  },

  goPrev() {
    if (!this.data.question.prevQuestionId) return;
    this.questionId = this.data.question.prevQuestionId;
    this.setData({ noteDraft: '', commentDraft: '', noteImages: [], commentImages: [] });
    this.refreshPage();
  },

  goNext() {
    if (!this.data.question.nextQuestionId) return;
    this.questionId = this.data.question.nextQuestionId;
    this.setData({ noteDraft: '', commentDraft: '', noteImages: [], commentImages: [] });
    this.refreshPage();
  },

  contactService() {
    const questionStem = encodeURIComponent(this.data.question.stem);
    wx.navigateTo({ url: `/pages/discussion/discussion?tab=qa&qaType=feedback&questionId=${this.questionId}&questionStem=${questionStem}` });
  }
});
