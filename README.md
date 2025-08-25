# Hustoday Website

一个现代化的企业官网项目，使用 React + TypeScript + Tailwind CSS 构建。

## 特性

- 🚀 基于 React 19 + TypeScript
- 🎨 使用 Tailwind CSS 4 进行样式设计
- 📱 移动端优先的响应式设计
- ⚡ 使用 Vite 进行快速构建
- 🐰 使用 Bun 作为包管理器

## 项目结构

```
hustoday-website/
├── src/
│   ├── views/
│   │   └── HomeView/
│   │       ├── IntroSection.tsx    # 介绍部分组件
│   │       ├── MainSection.tsx     # 主要部分组件
│   │       ├── FooterSection.tsx   # 页脚部分组件
│   │       └── index.tsx           # 首页视图
│   ├── router/                     # 路由配置
│   ├── styles/                     # 全局样式
│   └── App.tsx                     # 主应用组件
├── public/                         # 静态资源
│   ├── images/                     # 图片资源
│   └── fonts/                      # 字体文件
└── package.json                    # 项目依赖
```

## IntroSection 组件

`IntroSection` 组件实现了一个移动端优先的响应式布局：

### 移动端布局
- 垂直排列：图 → 文 → 图 → 文
- 图片在上，文字在下
- 居中对齐

### PC端布局
- 水平排列：图文 → 文图 → 图文 → 文图
- 交替布局，偶数项文字在左，奇数项文字在右
- 图片和文字并排显示

### 需要添加的图片

为了正常显示组件，需要在 `public/images/` 目录下添加以下图片：

1. `tech-innovation.jpg` - 科技创新相关图片
2. `quality-service.jpg` - 品质服务相关图片  
3. `team-collaboration.jpg` - 团队协作相关图片
4. `sustainable-growth.jpg` - 持续发展相关图片

### 使用方法

```tsx
import IntroSection from './views/HomeView/IntroSection'

function App() {
  return (
    <div>
      <IntroSection />
    </div>
  )
}
```

## 开发

```bash
# 安装依赖
bun install

# 启动开发服务器
bun run dev

# 构建生产版本
bun run build
```

## 技术栈

- **前端框架**: React 19
- **类型系统**: TypeScript
- **样式框架**: Tailwind CSS 4
- **构建工具**: Vite
- **包管理器**: Bun
- **代码规范**: ESLint + neostandard

## 响应式断点

- `sm`: 640px 及以上
- `md`: 768px 及以上  
- `lg`: 1024px 及以上
- `xl`: 1280px 及以上
- `2xl`: 1536px 及以上
