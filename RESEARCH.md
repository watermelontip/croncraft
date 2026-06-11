# CronCraft - 开源调研报告

> 调研时间: 2026-06-11

## 核心需求

Cron 表达式是开发者日常运维的必备工具，但其语法复杂、容易出错：
- `*/5 * * * *` 每5分钟？还是每小时第5分钟？
- `0 9 * * 1-5` 工作日9点？还是周一到周五？
- 时区处理、特殊字符（L, W, #）更是让人头疼

## 需求证据

1. **crontab.guru** — 全球访问量最大的 cron 工具，说明需求旺盛
2. **Stack Overflow** — cron 相关问题超过 100,000 个
3. **HN 讨论** — 定期有关于 cron 语法混淆的帖子

## 竞品分析

### 1. crontab.guru
- **优势**: 简洁，被广泛使用
- **不足**: UI 非常基础（白底黑字），无视觉反馈，无时区支持，无深色模式

### 2. cron-expression-descriptor (GitHub 4K+ stars)
- **优势**: 支持多语言描述
- **不足**: CLI/库，无 web UI

### 3. 各种 VSCode 插件
- **优势**: IDE 集成
- **不足**: 需要安装，不通用

## 开源项目调研

### 1. cron-parser (npm 2M+ weekly downloads)
- JavaScript cron 表达式解析器
- **借鉴**: 解析逻辑

### 2. cronstrue (GitHub 3K+ stars)
- 将 cron 表达式转换为人类可读描述
- **借鉴**: 描述生成逻辑

### 3. crontab.guru
- 最流行的在线 cron 工具
- **借鉴**: 功能设计，但 UI 需要大幅改进

## 我们的差异化

1. **视觉化编辑** — 点击选择字段，而非手写
2. **实时预览** — 显示接下来 N 次执行时间
3. **时区支持** — 选择时区查看对应时间
4. **深浅色主题** — 现代 UI 设计
5. **预设模板** — 常用 cron 表达式一键选择
6. **中文支持** — 中文描述和界面

## 技术选型

- **框架**: React + TypeScript + Vite
- **UI**: Tailwind CSS
- **cron 解析**: cron-parser
- **cron 描述**: cronstrue
- **部署**: GitHub Pages
