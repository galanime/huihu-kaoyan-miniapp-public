'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');

const storePath = path.resolve(__dirname, '../utils/appStore.js');

function loadStore() {
  const storage = {};
  global.wx = {
    getStorageSync(key) {
      return storage[key] || null;
    },
    setStorageSync(key, value) {
      storage[key] = value;
    },
    removeStorageSync(key) {
      delete storage[key];
    }
  };
  delete require.cache[storePath];
  return require(storePath);
}

test('公开演示订单必须同时校验手机号和订单号', () => {
  const store = loadStore();
  store.logoutUser();
  store.loginWithSchool('bupt', '');

  const bindResult = store.bindPhone('13800000000');
  assert.equal(bindResult.success, true);
  assert.equal(store.getProfileData().isVip, false);

  const mismatched = store.verifyOrder('NOT-A-MATCH');
  assert.equal(mismatched.success, false);
  assert.equal(store.getProfileData().isVip, false);

  const matched = store.verifyOrder('DEMO-VIP-001');
  assert.equal(matched.success, true);
  assert.equal(store.getProfileData().isVip, true);
});

test.after(() => {
  delete global.wx;
});
