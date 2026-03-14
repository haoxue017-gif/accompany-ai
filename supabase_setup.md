# 🚀 Supabase 配置指南

## 📋 前置准备

### 1. 创建Supabase项目
1. 访问 [Supabase官网](https://supabase.com)
2. 点击 "Start your project"
3. 使用GitHub或邮箱注册
4. 创建新项目

### 2. 获取项目信息
在Supabase项目设置中获取以下信息：
- **Project URL**: 在项目设置 → API 页面
- **Anon Key**: 在项目设置 → API 页面
- **Service Role Key**: 在项目设置 → API 页面 → `service_role` 密钥

## 🔧 数据库表结构

### 1. 创建 `emotion_records` 表
```sql
CREATE TABLE emotion_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL,
  emotion_type TEXT NOT NULL,
  emotion_intensity INTEGER NOT NULL CHECK (emotion_intensity BETWEEN 1 AND 5),
  emotion_reason TEXT,
  action_suggestion TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_emotion_records_user_id ON emotion_records(user_id);
CREATE INDEX idx_emotion_records_timestamp ON emotion_records(timestamp);
```

### 2. 创建 `user_memories` 表
```sql
CREATE TABLE user_memories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT UNIQUE NOT NULL,
  events JSONB DEFAULT '[]',
  emotions JSONB DEFAULT '[]',
  preferences JSONB DEFAULT '[]',
  last_checkin TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_user_memories_user_id ON user_memories(user_id);
```

### 3. 创建 `conversations` 表
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL,
  messages JSONB NOT NULL,
  emotion_type TEXT,
  intensity INTEGER,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_conversations_user_id ON conversations(user_id);
CREATE INDEX idx_conversations_timestamp ON conversations(timestamp);
```

## 🔐 RLS (Row Level Security) 策略

### 1. 启用RLS
```sql
-- 为所有表启用RLS
ALTER TABLE emotion_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
```

### 2. 创建访问策略
```sql
-- 用户只能访问自己的数据
CREATE POLICY "Users can view own emotion records"
  ON emotion_records FOR SELECT
  USING (user_id = current_user_id());

CREATE POLICY "Users can insert own emotion records"
  ON emotion_records FOR INSERT
  WITH CHECK (user_id = current_user_id());

CREATE POLICY "Users can view own memories"
  ON user_memories FOR SELECT
  USING (user_id = current_user_id());

CREATE POLICY "Users can update own memories"
  ON user_memories FOR UPDATE
  USING (user_id = current_user_id());

CREATE POLICY "Users can view own conversations"
  ON conversations FOR SELECT
  USING (user_id = current_user_id());

CREATE POLICY "Users can insert own conversations"
  ON conversations FOR INSERT
  WITH CHECK (user_id = current_user_id());
```

## ⚙️ 环境变量配置

### 更新 `.env.local` 文件
```bash
# Supabase配置
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# JWT配置
JWT_SECRET=your-secure-random-string-here
```

## 🧪 测试连接

### 1. 测试API连接
```bash
curl https://your-project.supabase.co/rest/v1/emotion_records \
  -H "apikey: your-anon-key" \
  -H "Authorization: Bearer your-service-role-key"
```

### 2. 测试后端连接
```bash
cd server
node test-supabase.js
```

## 🚀 部署建议

### 1. 生产环境配置
- 使用生产环境的Supabase项目
- 设置更安全的JWT密钥
- 启用HTTPS
- 配置CORS白名单

### 2. 监控和维护
- 设置数据库备份
- 监控API使用量
- 定期清理旧数据

---

## 📞 获取帮助

如果遇到问题，请：
1. 查看Supabase文档：https://supabase.com/docs
2. 检查项目设置中的API密钥
3. 确保RLS策略配置正确
4. 确认数据库表结构创建成功

---

**完成以上步骤后，您的项目将具备完整的数据持久化能力！**