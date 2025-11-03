# 部署指南

## 快速部署到 Vercel

### 步骤 1：安装依赖并测试

```bash
cd /Users/tuxol/Documents/DataVault/#CST/CarefreeReminder/CFR-1
npm install
npm run dev
```

访问 http://localhost:3000 确认项目运行正常。

### 步骤 2：创建 Git 仓库并推送到 GitHub

```bash
git init
git add .
git commit -m "feat: 初始化 Carefree Reminder 项目"
git branch -M main
git remote add origin https://github.com/你的用户名/carefree-reminder.git
git push -u origin main
```

### 步骤 3：部署到 Vercel

1. 访问 https://vercel.com 并登录
2. 点击 "Add New Project"
3. 选择 "Import Git Repository"
4. 找到并导入你的 `carefree-reminder` 仓库
5. 保持默认配置，点击 "Deploy"

### 步骤 4：添加 Postgres 数据库

1. 在 Vercel 项目仪表板中，点击 "Storage" 标签
2. 点击 "Create Database"
3. 选择 "Postgres"
4. 输入数据库名称（例如：carefree-reminder-db）
5. 选择区域（建议选择距离你最近的区域）
6. 点击 "Create"

数据库创建后，所有必要的环境变量会自动添加到你的项目中。

### 步骤 5：重新部署项目

1. 进入 "Deployments" 标签
2. 点击最新部署右侧的三个点
3. 选择 "Redeploy"
4. 确认重新部署

### 步骤 6：初始化数据库

部署完成后，访问你的应用。首次访问时，数据库表会自动创建。

你的应用现在已经可以从任何设备访问了！

## 本地开发配置

如果你想在本地开发并连接到 Vercel Postgres：

1. 在 Vercel 项目设置中，找到 "Settings" → "Environment Variables"
2. 复制所有 `POSTGRES_*` 开头的环境变量
3. 在项目根目录创建 `.env` 文件
4. 粘贴这些环境变量
5. 运行 `npm run dev`

## 常见问题

### Q: 数据没有保存？
A: 确保已经创建了 Postgres 数据库并重新部署了项目。

### Q: 如何查看错误日志？
A: 在 Vercel 项目页面，点击 "Deployments" → 选择一个部署 → 点击 "View Function Logs"

### Q: 如何更新代码？
A: 只需 push 新代码到 GitHub，Vercel 会自动重新部署：
```bash
git add .
git commit -m "更新描述"
git push
```

### Q: 如何自定义域名？
A: 在 Vercel 项目设置中，点击 "Domains" → 添加你的域名 → 按照提示配置 DNS

## 功能说明

### 三个页面

1. **进行中 (Doing)**
   - 显示已开始但未完成的事项
   - 按截止时间（deadline）从早到晚排序
   - 根据重要性显示不同大小（最重要的是最不重要的 5 倍大）
   - 根据重要性显示渐变颜色（白色→黄色→红色）

2. **即将开始 (Coming)**
   - 显示尚未开始的事项
   - 按开始时间（start time）从早到晚排序
   - 根据重要性显示渐变颜色

3. **已完成 (Done)**
   - 显示已完成的事项
   - 按完成时间（finish time）从最近到最远排序
   - 根据重要性显示渐变颜色

### 添加事项

点击右上角的"添加事项"按钮，填写：
- **事项名称**：必填
- **重要性**：1-9，默认为 4
- **截止时间**：默认为明天此时
- **开始时间**：默认为现在

### 操作事项

- **完成**：点击"完成"按钮，事项会移动到"已完成"页面
- **删除**：点击"删除"按钮永久删除事项

## 技术架构

- **前端**：Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **后端**：Next.js API Routes
- **数据库**：Vercel Postgres
- **部署**：Vercel (自动 CI/CD)

## 注意事项

1. 确保在 Vercel 中正确配置了 Postgres 数据库
2. 不要将 `.env` 文件提交到 Git
3. 生产环境的数据库连接信息存储在 Vercel 的环境变量中
4. 每次代码更新 push 后，Vercel 会自动重新部署

