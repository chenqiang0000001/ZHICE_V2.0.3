# 项目依赖管理

本目录包含项目所有依赖文件的统一管理。

## 目录结构

```
dependencies/
├── README.md                    # 本文件
├── python/                      # Python 依赖
│   ├── requirements.txt         # 生产环境依赖
│   ├── requirements-dev.txt     # 开发环境依赖
│   └── requirements-test.txt    # 测试环境依赖
├── nodejs/                      # Node.js 依赖
│   ├── package.json            # 前端项目依赖
│   └── package-lock.json       # 锁定版本文件
├── docker/                      # Docker 相关
│   ├── backend/                # 后端容器配置
│   ├── frontend/               # 前端容器配置
│   └── compose/                # Docker Compose 文件
├── config/                      # 配置文件
│   ├── .env.example            # 环境变量示例
│   ├── .env.dev                # 开发环境变量
│   └── .env.prod               # 生产环境变量
└── scripts/                     # 依赖管理脚本
    ├── install.sh              # 安装脚本
    ├── update.sh               # 更新脚本
    └── clean.sh                # 清理脚本
```

## 使用方法

### 安装所有依赖
```bash
./dependencies/scripts/install.sh
```

### 更新依赖
```bash
./dependencies/scripts/update.sh
```

### 清理依赖
```bash
./dependencies/scripts/clean.sh
```

## 依赖说明

### Python 依赖
- `requirements.txt`: 生产环境必需依赖
- `requirements-dev.txt`: 开发环境额外依赖
- `requirements-test.txt`: 测试环境专用依赖

### Node.js 依赖
- `package.json`: 前端项目依赖定义，包含完整的开发和生产依赖

### Docker 依赖
- 多环境容器配置（开发/生产）
- 统一的编排文件
- 优化的镜像构建
- 健康检查和安全配置

### 环境配置
- `.env.example`: 环境变量模板
- `.env.dev`: 开发环境配置
- `.env.prod`: 生产环境配置

## 迁移指南

如果您之前使用分散的依赖文件，请按以下步骤迁移：

### 1. 备份现有配置
```bash
# 备份现有的依赖文件
cp backend/requirements.txt backend/requirements.txt.bak
cp frontend/project-bolt-sb1-mgmhzuwz/project/package.json frontend/project-bolt-sb1-mgmhzuwz/project/package.json.bak
```

### 2. 使用新的依赖管理
```bash
# 清理旧的依赖
make clean

# 安装新的依赖结构
make install
```

### 3. 更新 Docker 配置
```bash
# 使用新的 Docker 配置
make docker-dev  # 开发环境
# 或
make docker-up   # 生产环境
```

### 4. 验证迁移
```bash
# 运行测试确保一切正常
make test

# 检查代码质量
make lint
```

## 版本管理

所有依赖版本都经过测试和验证，确保：
- 安全性：无已知安全漏洞
- 兼容性：各依赖间无冲突
- 稳定性：生产环境验证
- 性能：优化的版本选择

## 故障排除

### 常见问题

1. **Python 依赖冲突**
   ```bash
   # 清理并重新安装
   pip freeze | xargs pip uninstall -y
   ./dependencies/scripts/install.sh dev
   ```

2. **Node.js 依赖问题**
   ```bash
   # 清理 node_modules 并重新安装
   rm -rf frontend/project-bolt-sb1-mgmhzuwz/project/node_modules
   ./dependencies/scripts/install.sh dev
   ```

3. **Docker 构建失败**
   ```bash
   # 清理 Docker 缓存
   docker system prune -f
   make docker-build
   ```
