# 路径问题修复指南

## 问题原因

Next.js 无法处理项目路径中包含 `#` 字符的情况。当前项目路径为：
```
/Users/tuxol/Documents/DataVault/#CST/CarefreeReminder/CFR-1
```

路径中的 `#CST` 导致了 React Server Components bundler 错误。

## 解决方案

### 方案 1：移动项目到新路径（推荐）

```bash
# 1. 回到上层目录
cd /Users/tuxol/Documents/DataVault

# 2. 复制项目到新路径（没有 # 字符）
cp -r '#CST/CarefreeReminder/CFR-1' ~/CarefreeReminder

# 3. 进入新目录
cd ~/CarefreeReminder

# 4. 清理并重新安装
rm -rf node_modules .next package-lock.json
npm install

# 5. 运行开发服务器
npm run dev
```

### 方案 2：创建符号链接

```bash
# 创建一个没有特殊字符的符号链接
ln -s '/Users/tuxol/Documents/DataVault/#CST/CarefreeReminder/CFR-1' ~/CarefreeReminder

# 通过符号链接访问
cd ~/CarefreeReminder

# 清理并重新安装
rm -rf node_modules .next package-lock.json
npm install

# 运行
npm run dev
```

## 推荐步骤（最简单）

执行以下命令：

```bash
# 复制项目到用户目录
cp -r '/Users/tuxol/Documents/DataVault/#CST/CarefreeReminder/CFR-1' ~/CarefreeReminder

# 进入新目录
cd ~/CarefreeReminder

# 安装依赖
npm install

# 运行项目
npm run dev
```

然后访问 http://localhost:3000

## 验证

如果看到以下页面，说明问题已解决：
- 显示 "Carefree Reminder" 标题
- 有三个标签页：进行中、即将开始、已完成
- 显示 "数据库未配置" 的提示（这是正常的，需要在 Vercel 部署时配置数据库）

## 部署到 Vercel

项目路径问题不会影响 Vercel 部署，因为 Vercel 会创建自己的构建环境。按照以下步骤：

1. 将代码推送到 GitHub（从新路径）
2. 在 Vercel 导入项目
3. 创建 Postgres 数据库
4. 重新部署

详细步骤请参考 DEPLOYMENT.md 文件。

