const { getHomeDashboard, getLoginState } = require('../../utils/appStore');

Page({
  data: {
    dashboard: null
  },

  onShow() {
    const loginState = getLoginState();
    if (!loginState.loggedIn) {
      wx.reLaunch({ url: '/pages/login/login' });
      return;
    }
    this.refreshPage();
  },

  refreshPage() {
    this.setData({ dashboard: getHomeDashboard() });
  },

  openChapterPage() {
    wx.navigateTo({ url: '/pages/chapter/chapter?mode=chapter' });
  },

  openShortcut(event) {
    const { id } = event.currentTarget.dataset;
    if (id === 'chapter' || id === 'knowledge') {
      wx.navigateTo({ url: `/pages/chapter/chapter?mode=${id}` });
      return;
    }
    if (id === 'exam') {
      wx.navigateTo({ url: '/pages/exam-center/exam-center' });
      return;
    }
    if (id === 'wrong') {
      wx.switchTab({ url: '/pages/profile/profile' });
      return;
    }
    if (id === 'qa-manage' || id === 'discussion-review') {
      wx.switchTab({ url: '/pages/discussion/discussion' });
      return;
    }
    if (id === 'team-performance') {
      wx.switchTab({ url: '/pages/profile/profile' });
      return;
    }
    wx.showToast({ title: '该入口将在后续版本继续扩展', icon: 'none' });
  },

  openChapterQuestion(event) {
    wx.navigateTo({ url: `/pages/chapter/chapter?mode=chapter&highlight=${event.currentTarget.dataset.id}` });
  },

  openExamCenter() {
    wx.navigateTo({ url: '/pages/exam-center/exam-center' });
  },

  openThread(event) {
    const { id } = event.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/qa-detail/qa-detail?kind=qa&id=${id}` });
  }
});
