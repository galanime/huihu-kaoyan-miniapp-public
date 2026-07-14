#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const failures = [];

function readJson(relativePath) {
  try {
    return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8'));
  } catch (error) {
    failures.push(relativePath + ' 不是有效 JSON：' + error.message);
    return null;
  }
}

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function walk(dir, entries) {
  const result = entries || [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    if (['.git', 'node_modules', 'miniprogram_npm', '.codex'].includes(entry.name)) return;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, result);
    } else {
      result.push(fullPath);
    }
  });
  return result;
}

const app = readJson('app.json');
const project = readJson('project.config.json');
const pkg = readJson('package.json');

if (app) {
  assert(Array.isArray(app.pages) && app.pages.length > 0, 'app.json 必须声明至少一个页面。');
  (app.pages || []).forEach((route) => {
    ['.js', '.json', '.wxml', '.wxss'].forEach((extension) => {
      assert(fs.existsSync(path.join(root, route + extension)), '页面缺少文件：' + route + extension);
    });
  });
}

assert(project && project.appid === '', '公开版 project.config.json 不得携带真实 AppID。');
assert(pkg && pkg.dependencies && pkg.dependencies['@vant/weapp'] === '1.11.7', 'package.json 必须固定 @vant/weapp 版本。');

walk(root)
  .filter((file) => file.endsWith('.json') && file.includes(path.sep + 'pages' + path.sep))
  .forEach((file) => {
    const relative = path.relative(root, file);
    const json = readJson(relative);
    if (!json || !json.usingComponents) return;
    Object.entries(json.usingComponents).forEach(([name, componentPath]) => {
      if (String(componentPath).startsWith('@vant/weapp/')) {
        assert(pkg && pkg.dependencies && pkg.dependencies['@vant/weapp'], relative + ' 使用 ' + name + '，但未声明 @vant/weapp 依赖。');
      }
    });
  });

if (failures.length) {
  process.stderr.write('小程序结构检查失败（' + failures.length + ' 项）：\n' + failures.map((item) => '- ' + item).join('\n') + '\n');
  process.exitCode = 1;
} else {
  process.stdout.write('小程序结构检查通过：页面四件套、Vant 依赖和公开 AppID 均符合预期。\n');
}
