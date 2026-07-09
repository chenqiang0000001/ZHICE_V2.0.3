# 瑞辉智测平台 - 环境搭建指南

## 系统要求

- Python 3.9+
- Node.js 18+
- PostgreSQL 13+
- Redis 6+
- Docker & Docker Compose (可选)

## 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd RH-ZHICE2.0
```

### 2. 环境配置

```bash
# 复制环境变量文件
cp .env.example .env

# 编辑环境变量
vim .env
```

### 3. 使用 Docker 启动（推荐）

```bash
# 开发环境
docker-compose -f docker-compose.dev.yml up -d

# 生产环境
docker-compose up -d
```

### 4. 本地开发环境

#### 后端设置

```bash
# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 安装依赖
cd backend
pip install -r requirements-dev.txt

# 数据库迁移
python manage.py migrate

# 创建超级用户
python manage.py createsuperuser

# 启动开发服务器
python manage.py runserver
```

#### 前端设置

```bash
# 安装依赖
cd frontend/project-bolt-sb1-mgmhzuwz/project
npm install

# 启动开发服务器
npm run dev
```

## 使用 Makefile

项目提供了 Makefile 来简化常用操作：

```bash
# 查看所有可用命令
make help

# 安装所有依赖
make install

# 启动开发环境
make dev

# 运行测试
make test

# 代码检查和格式化
make lint
make format

# Docker 操作
make docker-build
make docker-up
make docker-down
```

## 项目结构

```
RH-ZHICE2.0/
├── backend/                 # Django 后端
│   ├── apps/               # 应用模块
│   ├── config/             # 项目配置
│   ├── requirements.txt    # 生产依赖
│   ├── requirements-dev.txt # 开发依赖
│   └── Dockerfile         # 生产环境镜像
├── frontend/               # React 前端
│   └── project-bolt-sb1-mgmhzuwz/
│       └── project/       # 前端项目
├── docs/                  # 项目文档
├── scripts/               # 部署脚本
├── docker-compose.yml     # 生产环境容器编排
├── docker-compose.dev.yml # 开发环境容器编排
├── Makefile              # 常用命令
└── pyproject.toml        # Python 项目配置
```

## 开发工具配置

### Pre-commit Hooks

```bash
# 安装 pre-commit
pip install pre-commit

# 安装 hooks
pre-commit install

# 手动运行检查
pre-commit run --all-files
```

### IDE 配置

推荐使用 VS Code 并安装以下扩展：

- Python
- Django
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- Docker

## 测试

```bash
# 后端测试
cd backend
python -m pytest

# 前端测试
cd frontend/project-bolt-sb1-mgmhzuwz/project
npm test

# 测试覆盖率
python -m pytest --cov=apps --cov-report=html
```

## 部署

### 开发环境部署

```bash
docker-compose -f docker-compose.dev.yml up -d
```

### 生产环境部署

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f
```

## 常见问题

### 1. 数据库连接失败

检查 PostgreSQL 服务是否启动，环境变量配置是否正确。

### 2. Redis 连接失败

检查 Redis 服务是否启动，端口是否被占用。

### 3. 前端构建失败

检查 Node.js 版本，清除 node_modules 重新安装依赖。

### 4. Docker 容器启动失败

检查端口占用情况，查看容器日志排查问题。

## 更多文档

- [API 文档](./API.md)
- [开发规范](./DEVELOPMENT.md)
- [部署指南](./DEPLOYMENT.md)
