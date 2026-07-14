const { getProfileData, logoutUser, updateUserProfile } = require('../../utils/appStore');

Page({
  data: {
    profile: null,
    nicknameDraft: '',
    avatarDraftText: '\u5b66',
    isEditingNickname: false,
    showNicknameEditor: false,
    isStudent: false,
    displayAvatarUrl: '',
    displayAvatarText: '\u5b66',
    identityCardClass: 'identity-card card',
    vipChipClass: 'info-chip free-chip',
    statusChipClass: 'status-chip is-off',
    statsPrimaryLabel: '\u5df2\u505a\u9898\u76ee',
    statsSecondaryLabel: '\u6b63\u786e\u7387',
    statsTertiaryLabel: '\u7b14\u8bb0 / \u8bc4\u8bba',
    notesSectionTitle: '\u6211\u7684\u7b14\u8bb0',
    emptyTitle: '',
    emptyDesc: '',
    hasMyNotes: false,
    hasAssignedThreads: false,
    myNotesList: [],
    assignedThreadList: [],
    menuGroups: []
  },

  onShow() {
    this.refreshPage();
  },

  refreshPage() {
    const profile = getProfileData();
    const isStudent = profile.userType === 'student';
    const myNotesList = isStudent ? (profile.myNotes || []).map((item) => ({
      ...item,
      hasImages: Boolean(item.images && item.images.length)
    })) : [];
    const assignedThreadList = isStudent ? [] : (profile.assignedThreads || []);

    this.setData({
      profile,
      nicknameDraft: profile.nickname || '',
      avatarDraftText: this.buildAvatarText(profile.nickname || ''),
      isEditingNickname: false,
      showNicknameEditor: false,
      isStudent,
      displayAvatarUrl: profile.avatarUrl || '',
      displayAvatarText: this.buildAvatarText(profile.nickname || profile.avatarText || ''),
      identityCardClass: isStudent ? 'identity-card card' : 'identity-card card is-staff',
      vipChipClass: profile.isVip ? 'info-chip vip-chip' : 'info-chip free-chip',
      statusChipClass: profile.isVip ? 'status-chip is-on' : 'status-chip is-off',
      statsPrimaryLabel: isStudent ? '\u5df2\u505a\u9898\u76ee' : '\u5f85\u5904\u7406',
      statsSecondaryLabel: isStudent ? '\u6b63\u786e\u7387' : '\u6ee1\u610f\u5ea6',
      statsTertiaryLabel: isStudent ? '\u7b14\u8bb0 / \u8bc4\u8bba' : '\u5904\u7406\u4e2d',
      notesSectionTitle: isStudent ? '\u6211\u7684\u7b14\u8bb0' : '\u5f53\u524d\u5206\u914d\u7b54\u7591',
      emptyTitle: isStudent ? '\u8fd8\u6ca1\u6709\u7b14\u8bb0\u548c\u8bc4\u8bba' : '\u5f53\u524d\u6ca1\u6709\u65b0\u7684\u5206\u914d\u7b54\u7591',
      emptyDesc: isStudent
        ? '\u53bb\u9898\u76ee\u9875\u5199\u4e0b\u4f60\u7684\u601d\u8def\uff0c\u8ba8\u8bba\u533a\u548c\u201c\u6211\u7684\u201d\u90fd\u4f1a\u540c\u6b65\u663e\u793a\u3002'
        : '\u53ef\u4ee5\u524d\u5f80\u8ba8\u8bba\u533a\u7ee7\u7eed\u5904\u7406\u5b98\u65b9\u56de\u590d\u6216\u7b49\u5f85\u65b0\u5de5\u5355\u8fdb\u5165\u3002',
      hasMyNotes: myNotesList.length > 0,
      hasAssignedThreads: assignedThreadList.length > 0,
      myNotesList,
      assignedThreadList,
      menuGroups: this.buildMenuGroups(profile)
    });
  },

  buildAvatarText(nickname) {
    const value = String(nickname || '').trim();
    return value ? value.slice(0, 1) : '\u5b66';
  },

  buildGroupItems(items) {
    return items.map((item, index) => ({
      ...item,
      showDivider: index < items.length - 1,
      cellClass: index < items.length - 1 ? 'menu-cell with-divider' : 'menu-cell'
    }));
  },

  buildMenuGroups(profile) {
    const menus = profile && profile.menus ? profile.menus : [];
    if (!menus.length) return [];

    if (profile.userType === 'student') {
      const learning = menus.filter((item) => ['switch-school', 'exam-center', 'qa-center'].includes(item.id));
      const service = menus.filter((item) => ['account-order', 'settings', 'contact'].includes(item.id));
      return [
        { title: '\u5b66\u4e60\u670d\u52a1', items: this.buildGroupItems(learning) },
        { title: '\u8d26\u53f7\u4e0e\u5e2e\u52a9', items: this.buildGroupItems(service) }
      ].filter((group) => group.items.length);
    }

    const workbench = menus.filter((item) => ['qa-center', 'discussion-review', 'team-performance'].includes(item.id));
    const account = menus.filter((item) => ['settings'].includes(item.id));
    return [
      { title: '\u5de5\u4f5c\u53f0', items: this.buildGroupItems(workbench) },
      { title: '\u8d26\u53f7\u8bbe\u7f6e', items: this.buildGroupItems(account) }
    ].filter((group) => group.items.length);
  },

  onNicknameInput(event) {
    const detail = event && event.detail;
    const nicknameDraft = detail && typeof detail === 'object' && Object.prototype.hasOwnProperty.call(detail, 'value')
      ? detail.value
      : (detail || '');
    this.setData({
      nicknameDraft,
      displayAvatarText: this.buildAvatarText(nicknameDraft)
    });
  },

  startNicknameEdit() {
    if (!this.data.isStudent) return;
    this.setData({
      isEditingNickname: true,
      showNicknameEditor: true,
      nicknameDraft: this.data.profile.nickname || '',
      displayAvatarText: this.buildAvatarText(this.data.profile.nickname || '')
    });
  },

  cancelNicknameEdit() {
    if (!this.data.profile) return;
    this.setData({
      isEditingNickname: false,
      showNicknameEditor: false,
      nicknameDraft: this.data.profile.nickname || '',
      displayAvatarText: this.buildAvatarText(this.data.profile.nickname || '')
    });
  },

  chooseAvatar() {
    if (!this.data.isStudent) return;
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const avatarUrl = res.tempFilePaths[0] || '';
        const result = updateUserProfile({
          nickname: this.data.nicknameDraft || this.data.profile.nickname,
          avatarUrl
        });
        wx.showToast({ title: result.message, icon: 'none' });
        if (result.success) {
          this.refreshPage();
        }
      }
    });
  },

  saveProfileNow() {
    const result = updateUserProfile({
      nickname: this.data.nicknameDraft,
      avatarUrl: this.data.displayAvatarUrl
    });
    wx.showToast({ title: result.message, icon: 'none' });
    if (result.success) {
      this.refreshPage();
    }
  },

  openSettings() {
    wx.navigateTo({ url: '/pages/settings/settings' });
  },

  handleMenu(event) {
    const { id } = event.currentTarget.dataset;
    if (id === 'switch-school') {
      wx.navigateTo({ url: '/pages/login/login?switch=1' });
      return;
    }
    if (id === 'account-order') {
      wx.navigateTo({ url: '/pages/account-order/account-order' });
      return;
    }
    if (id === 'exam-center') {
      wx.navigateTo({ url: '/pages/exam-center/exam-center' });
      return;
    }
    if (id === 'qa-center') {
      wx.switchTab({ url: '/pages/discussion/discussion' });
      return;
    }
    if (id === 'discussion-review') {
      wx.switchTab({ url: '/pages/discussion/discussion' });
      return;
    }
    if (id === 'team-performance') {
      wx.showToast({ title: '\u7ee9\u6548\u770b\u677f\u5df2\u5728\u5f53\u524d\u9875\u9762\u5c55\u793a', icon: 'none' });
      return;
    }
    if (id === 'settings') {
      this.openSettings();
      return;
    }
    if (id === 'contact') {
      wx.showToast({ title: '\u540e\u7eed\u53ef\u63a5\u5165\u5ba2\u670d\u6309\u94ae', icon: 'none' });
      return;
    }
    wx.showToast({ title: '\u8be5\u6a21\u5757\u5df2\u7eb3\u5165\u540e\u7eed\u7248\u672c', icon: 'none' });
  },

  logout() {
    logoutUser();
    wx.reLaunch({ url: '/pages/login/login' });
  }
});
