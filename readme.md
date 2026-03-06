# MCTP-FE

MCTP 项目前端项目, 使用uniapp vue3

## 🚀 快速开始

``````cmd
git clone https://github.com/SelfAbandonment/MCTP-FE.git
``````

然后引入到hbuilderx或者vscode中即可

## 🔀 Git 工作流(同后端规则)

- **`master`** — 受保护的主分支，仅通过 PR 合并
- **`develop`** — 开发分支，日常开发在此进行
- **功能分支** — 从 `develop` 创建，命名格式：`feat/功能名`、`fix/bug名`

> 详细贡献流程请查看 [CONTRIBUTING.md](https://gitcode.com/Mcreatopia/MCTP-API/blob/develop/CONTRIBUTING.md)

### Commit 规范

提交信息必须符合以下格式：

```
类型: 描述（不超过50字）
```

支持的类型：`feat` | `fix` | `docs` | `style` | `refactor` | `test` | `chore`

### 安装 pre-commit hooks

```bash
npm install --save-dev husky 
npm install --save-dev @commitlint/cli @commitlint/config-conventional
```

已经通过commitlint配置了和校检commit文本的钩子

## 📁 项目结构

```
├── pages/						# 业务页面文件夹
│ ├── index/					# 主页面们 (只能通过navigate到达的页面)
│ └── account/					# 用户中心相关
├── components/					# vue组件文件夹
├── static/						# 静态资源
├── uni_modules					# 存放uniapp插件 (类似node_module)
├── .hubuilderx/				# 项目调试配置文件夹
├── node_modules/				# node依赖们
├── .husky/						# pre-commit钩子相关
├── App.vue						# vue主应用, 配置全局样式和监听等
├── commitlint.config.js		# pre-commit钩子: 提交前检测是否符合Conventional Commits
├── index.html					# 搭载App.vue的主入口
├── main.js						# vue初始化入口
├── manifest.json				# uniapp应用配置
├── package.json				# 项目元信息/依赖/可执行脚本等(node)
├── package-lock.json			# 项目精确版本依赖树记录
├── pages.json					# 项目路由
├── uni.promisify.adaptor.js	# uniapp核心适配器文件: 将原本基于回调函数风格的异步API转换为基于 Promise 的风格 
└── uni.scss					#uniapp内置的常用样式变量
```

## 📜 License

MIT License
