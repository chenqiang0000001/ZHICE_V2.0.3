# 瑞辉智测平台 - 统一依赖管理

## 📦 概述

本项目采用统一的依赖管理策略，将所有依赖文件集中在 `dependencies/` 目录中管理，确保：

- **一致性**: 所有环境使用相同的依赖版本
- **可维护性**: 集中管理，易于更新和维护
- **可追溯性**: 清晰的版本控制和变更历史
- **自动化**: 脚本化的安装、更新和同步流程

## 🏗️ 目录结构

```
dependencies/
├── README.md                    # 依赖管理说明
├── project.json                 # 项目配置文件
├── python/                      # Python 依赖
│   ├── requirements.txt         # 生产环境
│   ├── requirements-dev.txt     # 开发环境
│   └── requirements-test.txt    # 测试环境
├── nodejs/                      # Node.js 依赖
│   └── package.json            # 统一的前端依赖
├── docker/                      # Docker 配置
│   ├── backend/                # 后端容器
│   ├── frontend/               # 前端容器
│   └── compose/                # 编排文件
├── config/                      # 环境配置
│   ├── .env.example            # 配置模板
│   ├── .env.dev                # 开发环境
│   └── .env.prod               # 生产环境
└── scripts/                     # 管理脚本
    ├── install.sh              # 安装依赖
    ├── update.sh               # 更新依赖
    ├── clean.sh                # 清理缓存
    └── sync.sh                 # 同步文件
```

## 🚀 快速开始
cd frontend\project-bolt-sb1-mgmhzuwz\project; npm run dev
### 1. 安装依赖

```bash
# 开发环境（推荐）
make install

# 生产环境
make install-prod

# 或直接使用脚本
./dependencies/scripts/install.sh dev
```

### 2. 同步依赖文件

```bash
# 将统一依赖同步到各项目目录
make sync
```

### 3. 启动项目

```bash
# 本地开发
make dev

# Docker 开发环境
make docker-dev

# Docker 生产环境
make docker-up
```

## 📋 依赖说明

### Python 依赖 (Backend)

| 文件 | 用途 | 说明 |
|------|------|------|
| `requirements.txt` | 生产环境 | 核心运行时依赖 |
| `requirements-dev.txt` | 开发环境 | 包含开发工具和调试工具 |
| `requirements-test.txt` | 测试环境 | 测试框架和工具 |

**主要依赖:**
- Django 4.2+ (Web 框架)
- DRF 3.14+ (API 框架)
- Celery 5.3+ (异步任务)
- PostgreSQL + Redis (数据存储)
- Selenium 4.15+ (自动化测试)

### Node.js 依赖 (Frontend)

| 技术栈 | 版本 | 说明 |
|--------|------|------|
| React | 18.3+ | 前端框架 |
| TypeScript | 5.5+ | 类型系统 |
| Vite | 5.4+ | 构建工具 |
| Ant Design | 5.12+ | UI 组件库 |
| React Query | 3.39+ | 数据获取 |

### Docker 配置

| 环境 | 配置文件 | 说明 |
|------|----------|------|
| 开发 | `docker-compose.dev.yml` | 开发环境容器编排 |
| 生产 | `docker-compose.yml` | 生产环境容器编排 |

**服务组件:**
- PostgreSQL 15 (数据库)
- Redis 7 (缓存/消息队列)
- Django (后端 API)
- React (前端应用)
- Nginx (反向代理)
- Celery (异步任务)

## 🔧 管理命令

### Makefile 命令

```bash
make help          # 查看所有可用命令
make install       # 安装开发环境依赖
make install-prod  # 安装生产环境依赖
make update        # 更新开发环境依赖
make update-prod   # 更新生产环境依赖
make sync          # 同步依赖文件
make clean         # 清理缓存和临时文件
make docker-dev    # 启动开发环境容器
make docker-up     # 启动生产环境容器
```

### 脚本命令

```bash
# 安装依赖
./dependencies/scripts/install.sh [dev|prod]

# 更新依赖
./dependencies/scripts/update.sh [dev|prod]

# 清理缓存
./dependencies/scripts/clean.sh

# 同步文件
./dependencies/scripts/sync.sh
```

## 🔄 工作流程

### 开发流程

1. **初始化项目**
   ```bash
   git clone <repository>
   cd RH-ZHICE2.0
   make install
   ```

2. **日常开发**
   ```bash
   make dev          # 启动开发服务
   make test         # 运行测试
   make lint         # 代码检查
   ```

3. **添加新依赖**
   ```bash
   # 编辑 dependencies/python/requirements-dev.txt
   # 或 dependencies/nodejs/package.json
   make sync         # 同步到项目目录
   make install      # 重新安装
   ```

### 部署流程

1. **构建镜像**
   ```bash
   make docker-build
   ```

2. **启动服务**
   ```bash
   make docker-up
   ```

3. **监控日志**
   ```bash
   make docker-logs
   ```

## 🛠️ 维护指南

### 依赖更新

1. **定期更新**
   ```bash
   make update       # 更新到最新兼容版本
   make test         # 验证更新
   ```

2. **安全更新**
   ```bash
   # 检查安全漏洞
   pip-audit -r dependencies/python/requirements.txt
   npm audit --audit-level moderate
   ```

### 版本管理

- 使用语义化版本控制
- 生产环境锁定具体版本
- 开发环境允许小版本更新
- 定期评估和升级主要版本

### 故障排除

1. **依赖冲突**
   ```bash
   make clean        # 清理所有缓存
   make install      # 重新安装
   ```

2. **容器问题**
   ```bash
   docker system prune -f  # 清理 Docker 缓存
   make docker-build       # 重新构建镜像
   ```

## 📈 最佳实践

1. **依赖管理**
   - 定期更新依赖版本
   - 使用虚拟环境隔离 Python 依赖
   - 锁定生产环境版本
   - 记录依赖变更原因

2. **安全考虑**
   - 定期扫描安全漏洞
   - 及时更新有安全问题的依赖
   - 使用官方镜像源
   - 最小化容器权限

3. **性能优化**
   - 使用多阶段 Docker 构建
   - 优化镜像层缓存
   - 并行安装依赖
   - 清理不必要的文件

## 🤝 贡献指南

1. 修改依赖前先讨论
2. 测试所有环境的兼容性
3. 更新相关文档
4. 提交前运行完整测试套件

---

**注意**: 请始终使用统一的依赖管理系统，避免直接修改各项目目录中的依赖文件。
