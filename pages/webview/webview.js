Page({
  data: {
    url: ''
  },

  onLoad(options) {
    const url = options && options.url ? decodeURIComponent(options.url) : '';
    const title = options && options.title ? decodeURIComponent(options.title) : '页面跳转';
    wx.setNavigationBarTitle({ title });
    this.setData({ url });
  }
});
