'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const { buildPlan, writeArtifacts } = require('../workflow/brief-to-miniapp');

test('一句话教育需求会生成 PRD、页面和 Vant 组件映射', () => {
  const plan = buildPlan('为考研学生做一个按院校刷通信原理题、看学习进度并提交答疑的小程序');
  assert.equal(plan.domain.id, 'education');
  assert.ok(plan.pages.some((page) => page.id === 'content'));
  assert.ok(plan.pages.some((page) => page.id === 'feedback'));
  assert.ok(plan.componentMap.some((item) => item.components.includes('@vant/weapp/button/index')));
});

test('规划器会把产物写入指定目录', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'brief-plan-'));
  try {
    const plan = buildPlan('做一个面向学员的课程学习小程序');
    const files = writeArtifacts(plan, tempDir);
    assert.equal(files.length, 8);
    assert.ok(fs.existsSync(path.join(tempDir, 'PRD.md')));
    assert.ok(fs.existsSync(path.join(tempDir, 'component-map.json')));
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
