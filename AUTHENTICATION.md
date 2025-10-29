# Authentication Module Documentation

## 概述

已完成登录/注册模块，使用GitHub暗色风格UI。

## 功能特性

### 1. 用户认证
- ✅ 用户注册
- ✅ 用户登录
- ✅ 用户注销
- ✅ 密码加密（bcrypt）
- ✅ JWT令牌认证
- ✅ Session会话管理
- ✅ 获取当前用户信息

### 2. 安全特性
- 🔐 密码使用bcrypt哈希加密
- 🎫 JWT令牌用于API认证
- 🍪 Session cookie用于Web认证
- ✅ 密码长度验证（最少6字符）
- ✅ 邮箱唯一性验证
- ✅ 密码强度检查

### 3. UI/UX
- 🎨 GitHub暗色主题风格
- 📱 响应式设计
- ✨ 流畅的动画效果
- 💬 实时错误提示
- 🔄 加载状态显示

## 文件结构

```
src/
├── controllers/
│   ├── authController.ts     # 认证控制器（注册/登录/注销）
│   ├── userController.ts     # 用户控制器（已更新支持密码）
│   └── cacheController.ts    # Redis缓存示例
├── entities/
│   └── User.ts               # 用户实体（已添加password字段）
├── middleware/
│   ├── authMiddleware.ts     # 认证中间件
│   └── errorHandler.ts      # 错误处理
├── routes/
│   ├── authRoutes.ts         # 认证路由
│   ├── userRoutes.ts         # 用户路由
│   └── index.ts             # 主路由（已更新）
└── database/
    ├── dataSource.ts         # MySQL连接
    └── redisClient.ts        # Redis连接

public/
├── login.html               # 登录页面（GitHub风格）
├── register.html            # 注册页面（GitHub风格）
└── dashboard.html           # 用户仪表板
```

## API端点

### 认证端点

#### 1. 注册用户
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**响应：**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. 登录
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secret123"
}
```

**响应：**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. 注销
```http
POST /api/auth/logout
```

**响应：**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### 4. 获取当前用户
```http
GET /api/auth/me
Cookie: connect.sid=...
```

**响应：**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 中间件

### requireAuth
验证用户是否已登录（通过session）

**使用示例：**
```typescript
import { requireAuth } from '../middleware/authMiddleware';

router.get('/protected', requireAuth, (req, res) => {
  // 只有已登录用户可以访问
});
```

### authenticateToken
验证JWT令牌

**使用示例：**
```typescript
import { authenticateToken } from '../middleware/authMiddleware';

router.get('/api-protected', authenticateToken, (req, res) => {
  // req.user 包含用户信息
});
```

## Web界面

### 访问地址

- **登录页面**: `http://localhost:3000/login`
- **注册页面**: `http://localhost:3000/register`
- **仪表板**: `http://localhost:3000/dashboard`
- **首页**: `http://localhost:3000/` (跳转到登录页)

### 使用流程

1. **注册新用户**
   - 访问 `/register`
   - 填写姓名、邮箱、密码
   - 点击"Create account"
   - 自动跳转到登录页

2. **登录**
   - 访问 `/login`
   - 输入邮箱和密码
   - 点击"Sign in"
   - 自动跳转到仪表板

3. **访问仪表板**
   - 显示用户信息
   - 提供快速操作
   - 可以查看API数据

## 环境变量

在 `.env` 文件中添加：

```env
SESSION_SECRET=your-session-secret-change-this-in-production
JWT_SECRET=your-jwt-secret-change-this-in-production
```

## 安全建议

1. **生产环境**：
   - 更改 `SESSION_SECRET` 和 `JWT_SECRET`
   - 使用 HTTPS
   - 设置 `secure: true` in session cookie
   - 启用CORS策略

2. **密码策略**：
   - 当前最少6字符
   - 生产环境建议至少8-12字符
   - 包含大小写字母、数字、特殊字符

3. **令牌**：
   - JWT默认7天过期
   - 生产环境建议缩短过期时间
   - 实现令牌刷新机制

## 技术栈

- **bcrypt**: 密码哈希加密
- **jsonwebtoken**: JWT令牌生成和验证
- **express-session**: 会话管理
- **TypeORM**: 数据库操作
- **MySQL**: 数据存储

## 下一步优化

- [ ] 添加邮箱验证
- [ ] 实现密码重置功能
- [ ] 添加双因素认证
- [ ] 实现令牌刷新
- [ ] 添加登录日志
- [ ] 实现速率限制
- [ ] 添加社交登录（OAuth）

