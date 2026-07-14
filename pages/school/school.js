const { getQuestionsBySchool } = require('../../utils/store');

Page({
  data: {
    school: null,
    questions: []
  },

  onLoad(options) {
    this.schoolId = options.id;
    this.refreshPage();
  },

  onShow() {
    if (this.schoolId) {
      this.refreshPage();
    }
  },

  refreshPage() {
    const { school, questions } = getQuestionsBySchool(this.schoolId);
    this.setData({ school, questions });
  },

  openQuestion(event) {
    const { id } = event.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/question/question?id=${id}`
    });
  }
});
