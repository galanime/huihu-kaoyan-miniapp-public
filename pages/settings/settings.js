const { logoutUser } = require('../../utils/appStore');

Page({
  handleAccountSecurity() {
    wx.showToast({ title: '后续可接修改手机号与账号保护', icon: 'none' });
  },

  handlePolicy() {
    wx.showToast({ title: '这里可放用户协议与隐私政策', icon: 'none' });
  },

  handleContact() {
    wx.showToast({ title: '后续可接客服会话或电话', icon: 'none' });
  },

  handleLogout() {
    logoutUser();
    wx.reLaunch({ url: '/pages/login/login' });
  }
});
