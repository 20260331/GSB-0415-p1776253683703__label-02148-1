# 汽车大师管理后台

## How to run

```bash
# 使用 Docker Compose 一键启动
docker-compose up -d --build

# 访问地址 http://localhost:8081
```

### 本地开发

```bash
cd frontend-admin
npm install
npm run dev
# 访问地址 http://localhost:8081

```

## 服务与账号

| 服务名称       | 端口 | 说明         |
|----------------|------|--------------|
| frontend-admin | 8081 | 管理后台前端 |

| 用户名   | 密码      |
|----------|------------|
| admin    | admin123   |
| operator | operator123 |

---
### 题目内容
在该文件夹 搭建一个使用vue 集成element-UI   脚手架搭建一个 后台管里项目 项目有首页看板 、大师车库、车型参数

### 技术栈

- Vue 3 + Composition API
- Vite 构建工具
- **Element Plus**（Element UI 的 Vue 3 版本）
- Pinia 状态管理
- Vue Router 路由管理
- Axios HTTP 请求
- SCSS 样式预处理
- ECharts 图表库

---

## 核心功能说明

### 1. 首页看板

**功能概述**：数据统计概览，所有数据来源于「大师车库」与「车型参数」的 Mock 数据，保证看板与业务数据一致。
**数据关联**：统计与图表均从 `api/garage.js`、`api/vehicle.js` 的 Mock 数据实时聚合。

---

### 2. 大师车库

**功能概述**：车辆管理列表，支持筛选、分页、增删改。

---

### 3. 车型参数

**功能概述**：车型参数配置与对比管理，支持筛选、卡片展示、多车型参数对比、详情与编辑。

---

## 项目结构

```
├── README.md
├── docker-compose.yml
├── .gitignore
└── frontend-admin/
    ├── package.json
    ├── Dockerfile
    ├── nginx.conf
    ├── vite.config.js
    ├── index.html
    ├── public/
    └── src/
        ├── main.js                  # 入口文件
        ├── App.vue                  # 根组件
        ├── api/                     # mock接口
        ├── layout/
        │   ├── index.vue            # 布局容器
        │   ├── Header.vue           # 顶部导航
        │   └── Sidebar.vue          # 侧边栏菜单
        ├── router/
        │   └── index.js             # 路由配置
        ├── store/
        │   ├── app.js               # 应用状态
        │   └── user.js              # 用户状态
        ├── styles/
        │   ├── index.scss           # 全局样式
        │   └── variables.scss       # SCSS 变量
        └── views/
            ├── dashboard/
            │   └── index.vue        # 首页看板
            ├── garage/
            │   └── index.vue        # 大师车库
            ├── login/
            │   └── index.vue        # 登录页
            └── vehicle-params/
                └── index.vue        # 车型参数
```
