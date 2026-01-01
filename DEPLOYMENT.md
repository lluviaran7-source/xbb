# Google Cloud 部署详细指南

这是一份详细的部署指南，帮助你将Meowscarf AI Designer部署到Google Cloud。

## 📋 部署前检查清单

- [ ] 拥有Google Cloud账号
- [ ] 安装了gcloud CLI
- [ ] 项目已推送到GitHub
- [ ] 拥有Gemini API密钥

## 🚀 快速部署步骤

### 第一步：准备Google Cloud项目

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目或选择现有项目
3. 记下你的项目ID（例如：my-project-123456）

### 第二步：启用必要的API

在Google Cloud Console中，启用以下API：

```bash
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

或者在Console界面中手动启用：
- Cloud Build API
- Cloud Run API  
- Container Registry API

### 第三步：配置Cloud Build触发器

1. 打开 [Cloud Build - 触发器](https://console.cloud.google.com/cloud-build/triggers)
2. 点击"连接代码库"
3. 选择GitHub，授权访问
4. 选择你的仓库（lluviaran7-source/xbb）
5. 点击"创建触发器"

**触发器配置：**
```yaml
名称: deploy-meowscarf
描述: 自动部署Meowscarf AI Designer
事件: 推送到分支
源: ^main$（或你的主分支名称）
配置: 
  类型: Cloud Build配置文件
  位置: /cloudbuild.yaml
```

**重要：替换变量**
在"替换变量"部分添加：
- 变量名: `_GEMINI_API_KEY`
- 值: 你的Gemini API密钥（从 https://aistudio.google.com/apikey 获取）

### 第四步：推送代码触发部署

```bash
# 添加所有新文件
git add Dockerfile .dockerignore cloudbuild.yaml

# 提交更改
git commit -m "Add Google Cloud deployment configuration"

# 推送到远程仓库
git push origin main
```

推送后，Cloud Build会自动：
1. 检测到代码变更
2. 执行cloudbuild.yaml中的步骤
3. 构建Docker镜像
4. 部署到Cloud Run
5. 返回应用URL

### 第五步：访问你的应用

部署成功后，你会在Cloud Build日志中看到应用URL，格式类似：
```
https://meowscarf-ai-designer-xxxxx-uc.a.run.app
```

## 🔧 手动部署（可选）

如果你想手动部署而不是自动部署：

```bash
# 1. 认证
gcloud auth login

# 2. 设置项目
gcloud config set project YOUR_PROJECT_ID

# 3. 提交构建
gcloud builds submit --config=cloudbuild.yaml \
  --substitutions=_GEMINI_API_KEY="your-api-key-here"
```

## 🐛 常见问题排查

### 问题1：找不到Dockerfile
**错误信息**: `lstat /workspace/Dockerfile: no such file or directory`
**解决方案**: 确保Dockerfile在项目根目录，并且已提交到git

### 问题2：构建超时
**错误信息**: `build timeout`
**解决方案**: 在cloudbuild.yaml中增加timeout配置：
```yaml
timeout: 1200s  # 20分钟
```

### 问题3：API密钥未设置
**错误信息**: 应用运行但功能不工作
**解决方案**: 检查Cloud Run服务的环境变量配置

### 问题4：权限错误
**错误信息**: `Permission denied`
**解决方案**: 
```bash
# 给Cloud Build服务账号授予Cloud Run管理员权限
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:YOUR_PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
  --role="roles/run.admin"

# 授予服务账号用户权限
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:YOUR_PROJECT_NUMBER@cloudbuild.gserviceaccount.com" \
  --role="roles/iam.serviceAccountUser"
```

## 📊 监控和日志

### 查看构建日志
访问：https://console.cloud.google.com/cloud-build/builds

### 查看应用日志
```bash
gcloud run logs read meowscarf-ai-designer --region=us-central1
```

或访问：https://console.cloud.google.com/run

## 💰 成本估算

Cloud Run采用按使用量付费：
- **免费额度**：每月200万请求，36万vCPU秒，18万GiB秒
- **超出后**：约$0.00002400/请求

小型应用通常在免费额度内。

## 🔒 安全建议

### 1. 保护API密钥
当前实现在前端直接使用API密钥，存在安全风险。建议：

**方案A：使用Secret Manager**
```yaml
# 在cloudbuild.yaml中
- name: 'gcr.io/cloud-builders/gcloud'
  args:
    - 'run'
    - 'deploy'
    - 'meowscarf-ai-designer'
    - '--set-secrets=GEMINI_API_KEY=gemini-key:latest'
```

**方案B：创建后端代理（推荐）**
创建一个简单的后端API来代理Gemini请求，避免在前端暴露密钥。

### 2. 限制访问
如果不需要公开访问：
```bash
gcloud run services update meowscarf-ai-designer \
  --no-allow-unauthenticated \
  --region=us-central1
```

## 🔄 更新部署

修改代码后，只需：
```bash
git add .
git commit -m "Update features"
git push
```

Cloud Build会自动重新部署。

## 📞 获取帮助

- [Cloud Run文档](https://cloud.google.com/run/docs)
- [Cloud Build文档](https://cloud.google.com/build/docs)
- [Gemini API文档](https://ai.google.dev/docs)

## ✅ 部署成功确认

部署成功后，你应该能够：
- [ ] 访问Cloud Run URL
- [ ] 看到应用界面正常加载
- [ ] Gemini API功能正常工作
- [ ] 在Cloud Run控制台看到服务运行状态为绿色

祝部署顺利！🎉

