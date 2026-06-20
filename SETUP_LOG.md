# StarFlow 项目搭建日志

> 记录所有项目改动，便于追踪和回顾

---

## Phase 1: 项目初始化 ✅

### 执行的操作

#### 1.1 创建 Next.js 项目
```bash
npx create-next-app@latest starflow --typescript --tailwind --eslint --app --src-dir
```

**创建的文件**：
- `package.json` - 项目配置
- `tsconfig.json` - TypeScript 配置
- `next.config.ts` - Next.js 配置
- `tailwind.config.ts` - Tailwind CSS 配置 (v4)
- `postcss.config.mjs` - PostCSS 配置
- `eslint.config.mjs` - ESLint 配置
- `src/app/layout.tsx` - 根布局
- `src/app/page.tsx` - 首页
- `src/app/globals.css` - 全局样式

#### 1.2 安装核心依赖
```bash
npm install @supabase/supabase-js @supabase/ssr lucide-react framer-motion date-fns recharts
```

**新增依赖**：
- `@supabase/supabase-js` - Supabase 客户端
- `@supabase/ssr` - Supabase SSR 支持
- `lucide-react` - 图标库
- `framer-motion` - 动画库
- `date-fns` - 日期处理
- `recharts` - 图表库

#### 1.3 初始化 Shadcn UI
```bash
npx shadcn@latest init -d
```

**创建的文件**：
- `components.json` - Shadcn UI 配置
- `src/lib/utils.ts` - 工具函数 (cn 函数)
- `src/components/ui/button.tsx` - 按钮组件

**修改的文件**：
- `src/app/globals.css` - 添加 CSS 变量
- `src/lib/utils.ts` - 工具函数

#### 1.4 添加 Shadcn UI 组件
```bash
npx shadcn@latest add card input dialog progress tabs avatar -y
```

**创建的组件**：
- `src/components/ui/card.tsx` - 卡片组件
- `src/components/ui/input.tsx` - 输入框组件
- `src/components/ui/dialog.tsx` - 对话框组件
- `src/components/ui/progress.tsx` - 进度条组件
- `src/components/ui/tabs.tsx` - 标签页组件
- `src/components/ui/avatar.tsx` - 头像组件

---

## Phase 2: Supabase 配置 ✅

### 创建的文件

- `.env.example` - 环境变量模板
- `.env.local` - 环境变量（需填入真实值）
- `src/lib/supabase/client.ts` - 浏览器端 Supabase 客户端
- `src/lib/supabase/server.ts` - 服务端 Supabase 客户端
- `src/lib/supabase/middleware.ts` - 认证中间件
- `src/middleware.ts` - Next.js 中间件入口
- `src/types/database.ts` - TypeScript 数据库类型定义
- `supabase/migrations/001_initial_schema.sql` - 数据库迁移脚本

### 数据库表结构

- `profiles` - 用户配置表
- `daily_records` - 每日记录表
- `universe_assets` - 宇宙资产表
- `reward_history` - 奖励历史表

---

## Phase 3: 认证系统 ✅

### 创建的文件

- `src/app/(auth)/layout.tsx` - 认证页面布局
- `src/app/(auth)/login/page.tsx` - 登录页面
- `src/app/(auth)/signup/page.tsx` - 注册页面
- `src/components/shared/Navigation.tsx` - 底部导航组件
- `src/app/(main)/layout.tsx` - 主应用布局

### 功能

- 邮箱密码登录/注册
- Supabase Auth 集成
- 受保护路由中间件
- 自动创建用户 Profile

---

## Phase 4: 回家模式核心功能 ✅

### 创建的文件

- `src/components/home/CountdownTimer.tsx` - 30分钟倒计时组件
- `src/components/home/ChallengeCard.tsx` - 挑战卡片组件
- `src/lib/hooks/useChallenge.ts` - 挑战逻辑 Hook
- `src/app/(main)/home/page.tsx` - 首页

### 功能

- 记录下班时间
- 记录到家时间
- 30分钟倒计时
- 洗澡完成记录
- 成功/失败判定
- 自动获得星星奖励

---

## Phase 5: 睡眠模式功能 ✅

### 创建的文件

- `src/components/sleep/BreathingGuide.tsx` - 4-7-8呼吸引导
- `src/components/sleep/MeditationTimer.tsx` - 冥想计时器
- `src/components/sleep/DailyReflection.tsx` - 每日反思
- `src/app/(main)/home/sleep/page.tsx` - 睡眠模式页面

### 功能

- 睡前准备流程引导
- 5分钟冥想计时
- 4-7-8呼吸法动画引导
- 轻松语气的反思问题
- 完成后获得星星奖励

---

## Phase 6: 宇宙成长可视化 ✅

### 创建的文件

- `src/lib/hooks/useUniverse.ts` - 宇宙数据 Hook
- `src/components/universe/UniverseCanvas.tsx` - 宇宙画布组件
- `src/app/(main)/universe/page.tsx` - 宇宙页面

### 功能

- 星空背景动画
- 天体对象可视化展示
- 点击查看获得日期
- 里程碑进度显示
- 成长规则说明

---

## Phase 7: 统计面板 ✅

### 创建的文件

- `src/app/(main)/profile/page.tsx` - 个人中心页面

### 功能

- 挑战成功率统计 (30天)
- 连续成功天数
- 累计记录天数
- 最近7天活动记录
- 当前成就展示

---

## 最终项目结构

```
starflow/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── (main)/
│   │   │   ├── layout.tsx
│   │   │   ├── home/
│   │   │   │   ├── page.tsx
│   │   │   │   └── sleep/page.tsx
│   │   │   ├── universe/page.tsx
│   │   │   └── profile/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── avatar.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── progress.tsx
│   │   │   └── tabs.tsx
│   │   ├── home/
│   │   │   ├── ChallengeCard.tsx
│   │   │   └── CountdownTimer.tsx
│   │   ├── sleep/
│   │   │   ├── BreathingGuide.tsx
│   │   │   ├── DailyReflection.tsx
│   │   │   └── MeditationTimer.tsx
│   │   ├── universe/
│   │   │   └── UniverseCanvas.tsx
│   │   └── shared/
│   │       └── Navigation.tsx
│   ├── lib/
│   │   ├── hooks/
│   │   │   ├── useChallenge.ts
│   │   │   └── useUniverse.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── middleware.ts
│   │   │   └── server.ts
│   │   └── utils.ts
│   ├── types/
│   │   └── database.ts
│   └── middleware.ts
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── public/
├── .env.example
├── .env.local
├── components.json
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## 使用说明

### 1. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 复制项目 URL 和 anon key
3. 更新 `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=你的项目URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=你的anon_key
   ```
4. 在 Supabase SQL Editor 中运行 `supabase/migrations/001_initial_schema.sql`

### 2. 启动开发服务器

```bash
cd starflow
npm run dev
```

访问 http://localhost:3000

---

## 技术栈总结

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS v4
- **UI组件**: Shadcn UI
- **动画**: Framer Motion
- **图标**: Lucide React
- **后端**: Supabase (PostgreSQL + Auth)
- **图表**: Recharts (已安装，可扩展)
