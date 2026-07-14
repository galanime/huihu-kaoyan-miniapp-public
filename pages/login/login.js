const { getLoginState, loginWithSchool, loginWithStaff, verifyOrder } = require('../../utils/appStore');

function normalizePhone(phone) {
  return String(phone || '').replace(/\D/g, '');
}

function readFieldValue(event) {
  const detail = event && event.detail;
  return detail && typeof detail === 'object' && Object.prototype.hasOwnProperty.call(detail, 'value')
    ? detail.value
    : (detail || '');
}

Page({
  data: {
    schools: [],
    selectedSchoolId: '',
    selectedSchoolName: '',
    phone: '',
    orderDraft: '',
    allowSwitch: false,
    staffHint: '',
    staffAccount: '',
    staffPassword: '',
    staffPanelVisible: false,
    enterButtonText: '进入题库'
  },

  onLoad(options) {
    this.allowSwitch = Boolean(options && options.switch === '1');
    this.setData({ allowSwitch: this.allowSwitch });
  },

  onShow() {
    const state = getLoginState();
    if (state.loggedIn && !this.data.allowSwitch) {
      wx.switchTab({ url: '/pages/index/index' });
      return;
    }
    this.applyLoginState(state);
  },

  getSchoolName(schoolId, schools) {
    const list = schools || this.data.schools || [];
    const school = list.find((item) => item.id === schoolId);
    return school ? school.name : '';
  },

  buildEnterButtonText(selectedSchoolName) {
    return selectedSchoolName ? `进入 ${selectedSchoolName} 题库` : '选择院校后进入题库';
  },

  decorateSchools(schools, selectedSchoolId) {
    return (schools || []).map((item) => ({
      ...item,
      isSelected: item.id === selectedSchoolId,
      cardClass: item.id === selectedSchoolId ? 'school-card is-active' : 'school-card',
      selectedText: item.id === selectedSchoolId ? '已选择' : '选择院校'
    }));
  },

  applyLoginState(state) {
    const selectedSchoolId = state.selectedSchoolId;
    const selectedSchoolName = this.getSchoolName(selectedSchoolId, state.schools);
    this.setData({
      schools: this.decorateSchools(state.schools, selectedSchoolId),
      selectedSchoolId,
      selectedSchoolName,
      phone: state.phone,
      orderDraft: state.orderNo || '',
      staffHint: state.staffHint || '',
      staffPanelVisible: false,
      enterButtonText: this.buildEnterButtonText(selectedSchoolName)
    });
  },

  openStaffPanel() {
    this.setData({ staffPanelVisible: true });
  },

  closeStaffPanel() {
    this.setData({
      staffPanelVisible: false,
      staffAccount: '',
      staffPassword: ''
    });
  },

  selectSchool(event) {
    const selectedSchoolId = event.currentTarget.dataset.id;
    const selectedSchoolName = this.getSchoolName(selectedSchoolId);
    this.setData({
      selectedSchoolId,
      selectedSchoolName,
      schools: this.decorateSchools(this.data.schools, selectedSchoolId),
      enterButtonText: this.buildEnterButtonText(selectedSchoolName)
    });
  },

  onPhoneInput(event) {
    this.setData({ phone: readFieldValue(event) });
  },

  onOrderInput(event) {
    this.setData({ orderDraft: readFieldValue(event) });
  },

  onStaffAccountInput(event) {
    this.setData({ staffAccount: readFieldValue(event) });
  },

  onStaffPasswordInput(event) {
    this.setData({ staffPassword: readFieldValue(event) });
  },

  enterStudentApp() {
    if (!this.data.selectedSchoolId) {
      wx.showToast({ title: '请先选择目标院校', icon: 'none' });
      return;
    }
    const normalizedPhone = normalizePhone(this.data.phone);
    const orderDraft = String(this.data.orderDraft || '').trim();

    if (normalizedPhone && !/^1\d{10}$/.test(normalizedPhone)) {
      wx.showToast({ title: '请输入正确的 11 位手机号', icon: 'none' });
      return;
    }

    loginWithSchool(this.data.selectedSchoolId, normalizedPhone);

    if (orderDraft) {
      if (!normalizedPhone) {
        wx.showToast({ title: '已进入题库，可稍后在账号页匹配订单', icon: 'none' });
      } else {
        const result = verifyOrder(orderDraft);
        wx.showToast({ title: result.message, icon: 'none' });
      }
    }

    wx.switchTab({ url: '/pages/index/index' });
  },

  enterStaffApp() {
    const result = loginWithStaff(this.data.staffAccount, this.data.staffPassword);
    if (!result.success) {
      wx.showToast({ title: result.message, icon: 'none' });
      return;
    }
    this.closeStaffPanel();
    wx.switchTab({ url: '/pages/index/index' });
  }
});
