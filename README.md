<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1M4HnQ16ZcSCI7-POMbDnJPa2x-ibr1r7

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install` 或 `pnpm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev` 或 `pnpm run dev`

## Deploy to Google Cloud

### 前置条件
- Google Cloud账号
- 安装并配置好gcloud CLI
- 启用以下API：
  - Cloud Build API
  - Cloud Run API
  - Container Registry API

### 方式一：手动部署

1. 确保你已登录Google Cloud：
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

2. 构建并部署：
   ```bash
   gcloud builds submit --config=cloudbuild.yaml
   ```

### 方式二：通过GitHub自动部署（推荐）

1. 在Google Cloud Console中打开Cloud Build
2. 点击"触发器" -> "创建触发器"
3. 连接你的GitHub仓库
4. 配置触发器：
   - **名称**：meowscarf-ai-designer-deploy
   - **事件**：推送到分支
   - **分支**：^main$ 或 ^master$
   - **配置**：Cloud Build配置文件（cloudbuild.yaml）
   - **替换变量**：添加 `_GEMINI_API_KEY` = 你的Gemini API密钥
5. 保存后，每次推送代码到主分支会自动部署

### 设置环境变量

在Google Cloud Console的Cloud Run服务中设置环境变量：
- `GEMINI_API_KEY`: 你的Gemini API密钥

### 部署文件说明

- **Dockerfile**: Docker容器配置，使用多阶段构建优化镜像大小
- **.dockerignore**: 排除不需要打包的文件
- **cloudbuild.yaml**: Google Cloud Build配置文件

### 注意事项

⚠️ **安全警告**：当前应用在前端直接使用Gemini API密钥。建议创建后端API代理来保护密钥安全。
