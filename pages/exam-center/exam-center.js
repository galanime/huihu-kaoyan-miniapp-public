const { getExamCenterData, startExamSession } = require('../../utils/appStore');

Page({
  data: {
    pageData: null
  },

  onShow() {
    this.refreshPage();
  },

  refreshPage() {
    this.setData({
      pageData: getExamCenterData()
    });
  },

  startExam(event) {
    const { id } = event.currentTarget.dataset;
    const result = startExamSession(id);
    if (!result || !result.success) {
      wx.showToast({ title: '暂时无法进入考试', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: `/pages/exam-room/exam-room?examId=${id}` });
  }
});
