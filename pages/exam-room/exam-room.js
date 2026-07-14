const { getExamRoomData, saveExamAnswer, submitExamSession } = require('../../utils/appStore');

Page({
  data: {
    pageData: null,
    currentQuestionIndex: 0,
    currentQuestion: null
  },

  onLoad(options) {
    this.examId = options.examId;
    this.refreshPage();
  },

  refreshPage() {
    const pageData = getExamRoomData(this.examId);
    const currentQuestionIndex = Math.min(this.data.currentQuestionIndex, pageData.questions.length - 1);
    this.setData({
      pageData,
      currentQuestionIndex,
      currentQuestion: pageData.questions[currentQuestionIndex]
    });
  },

  jumpQuestion(event) {
    const currentQuestionIndex = Number(event.currentTarget.dataset.index);
    this.setData({
      currentQuestionIndex,
      currentQuestion: this.data.pageData.questions[currentQuestionIndex]
    });
  },

  selectOption(event) {
    const { questionId, optionIndex } = event.currentTarget.dataset;
    const pageData = saveExamAnswer(this.examId, questionId, Number(optionIndex));
    this.setData({
      pageData,
      currentQuestion: pageData.questions[this.data.currentQuestionIndex]
    });
  },

  goPrev() {
    if (this.data.currentQuestionIndex <= 0) return;
    this.setData({
      currentQuestionIndex: this.data.currentQuestionIndex - 1,
      currentQuestion: this.data.pageData.questions[this.data.currentQuestionIndex - 1]
    });
  },

  goNext() {
    const total = this.data.pageData ? this.data.pageData.questions.length : 0;
    if (this.data.currentQuestionIndex >= total - 1) return;
    this.setData({
      currentQuestionIndex: this.data.currentQuestionIndex + 1,
      currentQuestion: this.data.pageData.questions[this.data.currentQuestionIndex + 1]
    });
  },

  submitExam() {
    const result = submitExamSession(this.examId);
    if (!result) {
      wx.showToast({ title: '暂时无法交卷', icon: 'none' });
      return;
    }
    wx.showModal({
      title: '交卷完成',
      content: `客观题得分 ${result.objectiveScore}/${result.totalScore}，正确率 ${result.accuracyRate}%。\n${result.subjectiveNotice}`,
      showCancel: false,
      success: () => {
        wx.navigateBack();
      }
    });
  }
});
