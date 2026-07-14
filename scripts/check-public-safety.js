#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const failures = [];
const skippedDirectories = new Set(['.git', 'node_modules', 'miniprogram_npm', '.codex', '.claude', '.agents', '.cursor', 'artifacts']);
const forbiddenExtensions = new Set(['.pdf', '.ipynb', '.py', '.pem', '.key', '.p12']);
const demoPhones = new Set(['13800000000', '13900000000']);

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function walk(dir, entries) {
  const result = entries || [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skippedDirectories.has(entry.name)) walk(fullPath, result);
      return;
    }
    result.push(fullPath);
  });
  return result;
}

const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
['.codex/', '.claude/', 'project.private.config.json', 'node_modules/', '*.pdf', '*.ipynb', '*.py'].forEach((rule) => {
  assert(gitignore.includes(rule), '.gitignore 缺少必要规则：' + rule);
});

walk(root).forEach((file) => {
  const relative = path.relative(root, file);
  const ext = path.extname(file).toLowerCase();
  if (forbiddenExtensions.has(ext)) {
    failures.push('不应公开的文件类型：' + relative);
    return;
  }
  if (relative === 'project.private.config.json') {
    failures.push('不应存在 project.private.config.json。');
    return;
  }
  if (fs.statSync(file).size > 1024 * 1024) return;
  const content = fs.readFileSync(file, 'utf8');

  if (/\bwx[a-z0-9]{16}\b/i.test(content)) failures.push('疑似真实小程序 AppID：' + relative);
  if (/(?:sk-[a-z0-9_-]{16,}|AKIA[0-9A-Z]{16})/i.test(content)) failures.push('疑似 API 密钥：' + relative);
  if (/(?:appsecret|api[_-]?key)\s*[:=]\s*['"][^'"]{8,}/i.test(content)) failures.push('疑似凭证赋值：' + relative);
  if (/http:\/\/baidu\.com/i.test(content)) failures.push('发现占位外链：' + relative);

  const phones = content.match(/(?<!\d)1[3-9]\d{9}(?!\d)/g) || [];
  phones.filter((phone) => !demoPhones.has(phone)).forEach(() => failures.push('疑似非演示手机号：' + relative));
});

if (failures.length) {
  process.stderr.write('公开安全检查失败（' + failures.length + ' 项）：\n' + failures.map((item) => '- ' + item).join('\n') + '\n');
  process.exitCode = 1;
} else {
  process.stdout.write('公开安全检查通过：未发现未忽略的过程文件、私有配置或疑似真实凭证。\n');
}
