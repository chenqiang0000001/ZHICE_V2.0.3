#!/bin/bash
# ============================================================================
# 瑞辉智测平台 - 依赖同步脚本
# 将统一的依赖文件同步到各个项目目录
# ============================================================================

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 获取脚本目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
DEPS_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

log_info "开始同步依赖文件..."
log_info "项目根目录: $PROJECT_ROOT"
log_info "依赖目录: $DEPS_DIR"

# 同步 Python 依赖到后端目录
log_info "同步 Python 依赖文件..."
cp "$DEPS_DIR/python/requirements.txt" "$PROJECT_ROOT/backend/requirements.txt"
cp "$DEPS_DIR/python/requirements-dev.txt" "$PROJECT_ROOT/backend/requirements-dev.txt"
cp "$DEPS_DIR/python/requirements-test.txt" "$PROJECT_ROOT/backend/requirements-test.txt"
log_success "Python 依赖文件同步完成"

# 同步 Node.js 依赖到前端目录
log_info "同步 Node.js 依赖文件..."
FRONTEND_DIR="$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project"
if [[ -d "$FRONTEND_DIR" ]]; then
    cp "$DEPS_DIR/nodejs/package.json" "$FRONTEND_DIR/package.json"
    log_success "Node.js 依赖文件同步完成"
else
    log_warning "前端目录不存在，跳过 Node.js 依赖同步"
fi

# 同步 Docker 文件
log_info "同步 Docker 配置文件..."
cp "$DEPS_DIR/docker/backend/Dockerfile" "$PROJECT_ROOT/backend/Dockerfile"
cp "$DEPS_DIR/docker/backend/Dockerfile.dev" "$PROJECT_ROOT/backend/Dockerfile.dev"
cp "$DEPS_DIR/docker/frontend/Dockerfile" "$PROJECT_ROOT/frontend/Dockerfile"
cp "$DEPS_DIR/docker/frontend/Dockerfile.dev" "$PROJECT_ROOT/frontend/Dockerfile.dev"
cp "$DEPS_DIR/docker/frontend/nginx.conf" "$PROJECT_ROOT/frontend/nginx.conf"
log_success "Docker 配置文件同步完成"

# 同步 Docker Compose 文件
log_info "同步 Docker Compose 文件..."
cp "$DEPS_DIR/docker/compose/docker-compose.yml" "$PROJECT_ROOT/docker-compose.yml"
cp "$DEPS_DIR/docker/compose/docker-compose.dev.yml" "$PROJECT_ROOT/docker-compose.dev.yml"
log_success "Docker Compose 文件同步完成"

# 同步环境配置文件
log_info "同步环境配置文件..."
if [[ ! -f "$PROJECT_ROOT/.env" ]]; then
    cp "$DEPS_DIR/config/.env.example" "$PROJECT_ROOT/.env"
    log_success "创建 .env 文件"
else
    log_warning ".env 文件已存在，跳过创建"
fi

# 备份并更新 .env.example
cp "$DEPS_DIR/config/.env.example" "$PROJECT_ROOT/.env.example"
log_success "环境配置文件同步完成"

# 创建符号链接（如果支持）
if command -v ln &> /dev/null; then
    log_info "创建符号链接..."
    
    # 创建依赖管理的符号链接
    if [[ ! -L "$PROJECT_ROOT/deps" ]]; then
        ln -sf "dependencies" "$PROJECT_ROOT/deps"
        log_success "创建 deps -> dependencies 符号链接"
    fi
fi

log_success "所有依赖文件同步完成！"
log_info "建议运行以下命令验证同步结果："
log_info "1. make install  # 重新安装依赖"
log_info "2. make test     # 运行测试"
log_info "3. make lint     # 检查代码质量"
