# AgentScope

AgentScope 是一个本地 AI Coding Agent 用量分析工具，当前版本只读取本机日志，支持 Codex 和 Claude Code，并生成静态看板与导出文件。

## 功能

- 纯本地运行
  - 不使用数据库
  - 不调用云端 API
  - 只读取本地日志文件
- 支持 Windows
- 支持解析：
  - Codex：`%USERPROFILE%\.codex\sessions`
  - Claude Code：`%USERPROFILE%\.claude\projects`
- 生成静态输出：
  - `generated/data.js`
  - `generated/data.raw.js`
  - `generated/usage.csv`
- 支持中英文界面，默认中文
- 支持本地模型价格配置页面
- 支持估算费用，并明确仅为估算值

## 技术栈

- Node.js
- TypeScript
- fast-glob
- chokidar
- dayjs
- commander
- ECharts
- 原生 HTML / CSS / JS

## 快速开始

```bash
npm install
npm run serve
```

启动后可访问：

- 看板首页：[http://127.0.0.1:4173/](http://127.0.0.1:4173/)
- 价格配置页：[http://127.0.0.1:4173/pricing.html](http://127.0.0.1:4173/pricing.html)

## 命令

- `npm run scan`
  - 扫描本地日志并重新生成输出文件
- `npm run watch`
  - 监听日志目录变化并自动重建
- `npm run serve`
  - 启动本地静态服务，并在启动前自动扫描一次

## 主要页面

### 主页面

主页面包含：

- 汇总统计卡片
- 每日 Token 趋势图
- 模型分布图
- 活跃项目表
- 最近会话表
- 解析警告区

支持筛选：

- Agent
- 时间范围
- 项目
- 模型

时间趋势图支持：

- 绝对值
- 占比
- 对数

最近会话默认优先展示会话摘要，而不是原始 `sessionId`，标题最多显示两行，超出部分自动用 `...` 省略。

### 价格配置页面

价格配置页用于本地维护模型价格，只提供供应商官网入口，不自动抓取价格。

支持：

- 新增
- 编辑
- 删除
- 复制
- 导入 `pricing.json`
- 导出 `pricing.json`
- 恢复默认模板
- 保存后自动重算历史估算费用

## 价格配置

实际使用的价格配置文件：

- `config/pricing.json`

默认模板文件：

- `config/default-pricing-template.json`

规则如下：

- 系统不会联网抓取价格
- 页面只提供供应商官方价格页入口
- 用户需要自行打开官网查看价格并手动填写
- 费用计算只读取 `config/pricing.json`
- 如果 `config/pricing.json` 不存在，会基于默认模板自动初始化

### 未配置价格时

- 仍然统计 Token
- 费用显示为 `N/A`
- 不会按 `0` 计算

### 多币种时

当前支持：

- `USD`
- `CNY`

如果同一聚合范围内混入多种币种：

- 不会强行混算
- 聚合费用显示为 `N/A`

## 默认模板说明

默认模板内置了以下供应商官网价格入口：

- OpenAI
- Anthropic
- Zhipu / GLM
- Z.AI
- Xiaomi MiMo
- DeepSeek
- Alibaba Qwen / Bailian
- Volcengine Ark
- SiliconFlow

当前默认模板和实际配置中，已经预填了常见 OpenAI GPT 模型价格：

- `gpt-5`
- `gpt-5.2`
- `gpt-5.3-codex`
- `gpt-5.4`
- `gpt-5.5`

其他供应商模型默认主要提供模型名、供应商名和官网价格链接，价格需要你自行补充。

## 输出文件

- `generated/data.js`
  - 聚合后的看板数据
- `generated/data.raw.js`
  - 规范化后的原始明细 `UsageRecord[]`
- `generated/usage.csv`
  - 适合 Excel / 表格工具分析的平铺数据
- `cache/scan-cache.json`
  - 增量扫描缓存

## 估算费用说明

AgentScope 中显示的费用：

- 基于本地日志中的 Token 用量
- 结合本地 `pricing.json` 中配置的价格计算

它只是估算值，不代表任何官方账单。

## 解析与安全

- 解析器采用宽松策略
  - 字段缺失不会导致整体扫描失败
  - JSON 解析失败的单行会跳过
  - 跳过信息会记录到 warning
- AgentScope 只读日志，不修改日志
- 不会修改：
  - `.codex` 目录下任何文件
  - `.claude` 目录下任何文件
- 只会写入本项目自己的文件，例如：
  - `generated/*`
  - `cache/scan-cache.json`
  - `config/pricing.json`

## 目录结构

```text
AgentScope/
├─ package.json
├─ tsconfig.json
├─ README.md
├─ config/
│  ├─ paths.json
│  ├─ pricing.json
│  └─ default-pricing-template.json
├─ src/
│  ├─ index.ts
│  ├─ scanner/
│  ├─ parser/
│  ├─ aggregator/
│  ├─ cost/
│  ├─ pricing/
│  ├─ output/
│  └─ types/
├─ cache/
│  └─ scan-cache.json
├─ generated/
│  ├─ data.js
│  ├─ data.raw.js
│  └─ usage.csv
└─ web/
   ├─ index.html
   ├─ pricing.html
   ├─ app.js
   ├─ pricing.js
   └─ style.css
```

## 推荐使用方式

1. 执行 `npm run serve`
2. 打开主页面查看用量
3. 如果费用显示为 `N/A`，进入价格配置页
4. 根据官网价格手动填写对应模型价格
5. 保存并自动重算历史估算费用
