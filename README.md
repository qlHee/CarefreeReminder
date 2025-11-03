# Carefree Reminder

一个简洁的提醒事项管理系统，支持云端存储，可从任意设备访问。

## 功能特点

- **三个视图**：
  - **进行中 (Doing)**：按截止时间排序，根据重要性显示不同大小和颜色
  - **即将开始 (Coming)**：按开始时间排序
  - **已完成 (Done)**：按完成时间排序

- **智能颜色系统**：根据重要性(1-9)显示渐变颜色，从白色→黄色→红色

- **云端存储**：使用 Vercel Postgres 实现数据持久化

## 部署到 Vercel

### 1. 准备工作

确保你有一个 GitHub 账号和 Vercel 账号。

### 2. 推送代码到 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <你的GitHub仓库地址>
git push -u origin main
```

### 3. 在 Vercel 上部署

1. 访问 [Vercel](https://vercel.com)
2. 点击 "Add New Project"
3. 导入你的 GitHub 仓库
4. 点击 "Deploy"

### 4. 设置 Postgres 数据库

1. 在 Vercel 项目页面，点击 "Storage" 标签
2. 点击 "Create Database"
3. 选择 "Postgres"
4. 创建数据库后，环境变量会自动添加到你的项目中
5. 重新部署项目以应用数据库配置

### 5. 初始化数据库

部署完成后，首次访问时会自动创建数据库表。

## 本地开发

### 安装依赖

```bash
npm install
```

### 配置环境变量

创建 `.env` 文件并添加 Postgres 连接信息（从 Vercel 项目设置中获取）：

```
POSTGRES_URL=
POSTGRES_PRISMA_URL=
POSTGRES_URL_NON_POOLING=
POSTGRES_USER=
POSTGRES_HOST=
POSTGRES_PASSWORD=
POSTGRES_DATABASE=
```

### 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 技术栈

- **框架**：Next.js 14 (App Router)
- **语言**：TypeScript
- **样式**：Tailwind CSS
- **数据库**：Vercel Postgres
- **部署**：Vercel

## 使用说明

1. **添加事项**：点击右上角"添加事项"按钮
2. **完成事项**：在"进行中"或"即将开始"页面点击"完成"按钮
3. **删除事项**：点击"删除"按钮
4. **查看不同视图**：点击顶部的标签页切换视图

## License

MIT

