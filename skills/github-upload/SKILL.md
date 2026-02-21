---
name: github-upload
description: GitHub 项目上传与发布工具 - 包含用户个人配置
---

# GitHub 上传技能

## 用户配置信息
- **GitHub 用户名**: `moyu12-ae`
- **GitHub 邮箱**: `a2059119841@gmail.com`
- **默认分支**: `main` 或 `zh-cn` (根据项目情况选择)

## 使用流程

### 1. Git 配置
每次在新项目中使用时，首先配置 Git 用户信息：
```bash
git config user.name "moyu12-ae"
git config user.email "a2059119841@gmail.com"
```

### 2. 提交更改
```bash
git add .
git commit -m "提交信息"
```

### 3. Fork 与推送流程

#### 方式 A: 手动 Fork (推荐)
1. 在 GitHub 网站访问原项目仓库
2. 点击右上角 "Fork" 按钮，Fork 到自己的账户 (`moyu12-ae`)
3. 将 Fork 后的仓库添加为远程：
   ```bash
   git remote add myfork https://github.com/moyu12-ae/<仓库名>.git
   ```
4. 推送分支：
   ```bash
   git push myfork <分支名>
   ```

#### 方式 B: 直接推送 (需要先创建仓库)
1. 在 GitHub 上创建新仓库
2. 添加远程并推送：
   ```bash
   git remote add origin https://github.com/moyu12-ae/<仓库名>.git
   git push -u origin main
   ```

### 4. 常用 Git 命令
- 查看当前状态：`git status`
- 查看提交历史：`git log --oneline`
- 查看远程仓库：`git remote -v`
- 创建新分支：`git checkout -b <分支名>`

## 注意事项
- 提交前确保已配置正确的用户名和邮箱
- 推送前确保远程仓库已正确添加
- 对于 Fork 的项目，`origin` 通常指向原上游仓库，`myfork` 指向自己的 Fork

## 最后更新
- **日期**: 2026-02-20
- **创建者**: suzent assistant
