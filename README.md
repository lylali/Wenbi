# 文章 (Wenzhang) — Reader App

中文小说阅读平台 MVP。独立 repo，日后并入笔主 monorepo。

## 项目结构

```
wenzhang/
├── shared/          # 共享 TypeScript 类型（前后端共用）
├── backend/         # NestJS + Prisma + PostgreSQL API
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/          # 登录（手机号 + 验证码）
│   │   │   ├── works/         # 作品、章节 CRUD
│   │   │   ├── authors/       # 作者注册和主页
│   │   │   └── interactions/  # 点赞、收藏
│   │   ├── common/
│   │   │   ├── dummy-data.ts  # ← 所有虚拟数据在这里
│   │   │   ├── prisma.service.ts
│   │   │   ├── guards/
│   │   │   └── decorators/
│   │   └── config/
│   └── prisma/schema.prisma
└── frontend/        # React Native + Expo
    ├── app/         # Expo Router 路由
    ├── src/
    │   ├── screens/       # 页面组件
    │   ├── components/    # 可复用组件
    │   ├── services/      # API 调用层
    │   ├── data/dummy.ts  # ← 前端虚拟数据在这里
    │   ├── hooks/         # Zustand stores
    │   ├── theme/tokens.ts # ← 所有颜色/字体/间距
    │   ├── types/
    │   └── utils/
    └── app.json
```

## 快速开始

### 切换数据源

**使用虚拟数据（默认，无需数据库）**

前端：`src/services/api-client.ts`
```ts
export const USE_DUMMY_DATA = true;  // ← 改这里
```

后端：`backend/.env`
```
DATA_SOURCE=dummy  # ← 改这里
```

**使用真实数据库**

```ts
export const USE_DUMMY_DATA = false;
```
```
DATA_SOURCE=db
DATABASE_URL=postgresql://...
```

---

### 后端启动

```bash
cd backend
cp .env.example .env
# 编辑 .env，填入 JWT_SECRET 和（如果用数据库）DATABASE_URL
npm install
npm run start:dev
```

API 运行在 `http://localhost:3000/api`

**如果使用数据库，初始化表：**
```bash
npx prisma migrate dev --name init
```

---

### 前端启动

```bash
cd frontend
npm install
npx expo start --ios
```

开发模式：任意 11 位手机号 + 任意 6 位数字验证码即可登录。

---

## API 端点

| 方法 | 路径 | 认证 | 说明 |
|------|------|------|------|
| POST | /auth/send-code | 公开 | 发送验证码 |
| POST | /auth/login | 公开 | 登录/注册 |
| GET | /works | 公开 | 作品列表 |
| GET | /works/:id | 公开 | 作品详情 |
| GET | /works/:id/chapters | 公开 | 章节列表 |
| GET | /works/:id/chapters/:order | 公开 | 章节内容 |
| POST | /works/parse-upload | 需登录 | 解析上传文件 |
| POST | /works | 需登录 | 发布作品 |
| POST | /authors/register | 需登录 | 注册为作者 |
| GET | /authors/me | 需登录 | 我的作者信息 |
| GET | /authors/:id | 公开 | 作者主页 |
| POST | /works/:id/like | 需登录 | 点赞 |
| DELETE | /works/:id/like | 需登录 | 取消点赞 |
| POST | /works/:id/collect | 需登录 | 收藏 |
| DELETE | /works/:id/collect | 需登录 | 取消收藏 |

---

## 并入笔主 monorepo

日后并入时：
1. 将 `backend/src/modules/` 下的模块复制到笔主 `apps/backend/src/modules/`
2. 将 `frontend/` 整体复制到笔主 `apps/reader-app/`
3. `shared/types` 合并到笔主 `packages/shared`
4. Prisma schema 合并（注意表名冲突）
5. 删除本 repo

---

## 技术栈

| 层 | 技术 |
|----|------|
| 前端 | React Native + Expo SDK 51 + Expo Router |
| 状态管理 | Zustand |
| 后端 | NestJS 10 + TypeScript |
| 数据库 ORM | Prisma 5 |
| 数据库 | PostgreSQL |
| 认证 | JWT + Passport |
| 文件解析 | mammoth（Word）+ 自研 Markdown 解析 |
