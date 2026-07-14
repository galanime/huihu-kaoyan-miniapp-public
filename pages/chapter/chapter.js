const { getChapterPageData } = require('../../utils/appStore');

Page({
  data: {
    pageData: null,
    selectedMode: 'chapter',
    highlight: ''
  },

  onLoad(options) {
    this.setData({
      selectedMode: options.mode || 'chapter',
      highlight: options.highlight || ''
    });
    this.refreshPage();
  },

  onShow() {
    this.refreshPage();
  },

  refreshPage() {
    this.setData({
      pageData: getChapterPageData(this.data.selectedMode)
    });
  },

  switchMode(event) {
    this.setData({
      selectedMode: event.currentTarget.dataset.id
    });
    this.refreshPage();
  },

  openQuestion(event) {
    const locked = event.currentTarget.dataset.locked === true || event.currentTarget.dataset.locked === 'true';
    if (locked) {
      wx.showToast({ title: '免费用户每章可体验 3 题', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: `/pages/question/question?id=${event.currentTarget.dataset.id}` });
  }
});
