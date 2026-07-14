const { getProfileData, bindPhone, verifyOrder, PURCHASE_URL } = require('../../utils/appStore');

function readFieldValue(event) {
  const detail = event && event.detail;
  return detail && typeof detail === 'object' && Object.prototype.hasOwnProperty.call(detail, 'value')
    ? detail.value
    : (detail || '');
}

Page({
  data: {
    profile: null,
    phoneDraft: '',
    orderDraft: '',
    showBuyButton: false
  },

  onShow() {
    this.refreshPage();
  },

  refreshPage() {
    const profile = getProfileData();
    this.setData({
      profile,
      phoneDraft: profile.rawPhone || '',
      orderDraft: profile.orderNo || '',
      showBuyButton: profile.userType === 'student' && !profile.isVip
    });
  },

  onPhoneInput(event) {
    this.setData({ phoneDraft: readFieldValue(event) });
  },

  onOrderInput(event) {
    this.setData({ orderDraft: readFieldValue(event) });
  },

  bindPhoneNow() {
    const result = bindPhone(this.data.phoneDraft);
    wx.showToast({ title: result.message, icon: 'none' });
    if (result.success) {
      this.refreshPage();
    }
  },

  verifyOrderNow() {
    const draftPhone = String(this.data.phoneDraft || '').trim();
    if (draftPhone && draftPhone !== this.data.profile.rawPhone) {
      const bindResult = bindPhone(draftPhone);
      if (!bindResult.success) {
        wx.showToast({ title: bindResult.message, icon: 'none' });
        return;
      }
    }

    const result = verifyOrder(this.data.orderDraft);
    wx.showToast({ title: result.message, icon: 'none' });
    if (result.success) {
      this.refreshPage();
    }
  },

  openPurchase() {
    if (!PURCHASE_URL) {
      wx.showModal({
        title: '购买入口未接入',
        content: '当前为公开演示版，未接入支付或外部链接。正式项目请接入已审核的 HTTPS 购买服务，并完成订单与风控校验。',
        showCancel: false
      });
      return;
    }
    wx.navigateTo({ url: `/pages/webview/webview?url=${encodeURIComponent(PURCHASE_URL)}&title=${encodeURIComponent('\u8d2d\u4e70\u9875\u9762')}` });
  }
});
