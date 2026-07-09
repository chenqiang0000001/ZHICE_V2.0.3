#!/bin/bash
# ============================================================================
# 瑞辉智测平台 - 依赖安装脚本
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

# 检查命令是否存在
check_command() {
    if ! command -v $1 &> /dev/null; then
        log_error "$1 未安装，请先安装 $1"
        exit 1
    fi
}

# 获取脚本目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
DEPS_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

log_info "开始安装项目依赖..."
log_info "项目根目录: $PROJECT_ROOT"
log_info "依赖目录: $DEPS_DIR"

# 检查必要的命令
log_info "检查系统依赖..."
check_command "python3"
check_command "pip"
check_command "node"
check_command "npm"

# 安装 Python 依赖
log_info "安装 Python 依赖..."
cd "$PROJECT_ROOT"

# 检查是否在虚拟环境中
if [[ "$VIRTUAL_ENV" == "" ]]; then
    log_warning "建议在虚拟环境中安装 Python 依赖"
    read -p "是否继续？(y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        log_info "已取消安装"
        exit 0
    fi
fi

# 安装后端依赖
if [[ "$1" == "dev" ]]; then
    log_info "安装开发环境 Python 依赖..."
    pip install -r "$DEPS_DIR/python/requirements-dev.txt"
else
    log_info "安装生产环境 Python 依赖..."
    pip install -r "$DEPS_DIR/python/requirements.txt"
fi

log_success "Python 依赖安装完成"

# 安装 Node.js 依赖
log_info "安装 Node.js 依赖..."
cd "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project"

# 复制统一的 package.json
cp "$DEPS_DIR/nodejs/package.json" ./package.json

# 安装依赖
npm install

log_success "Node.js 依赖安装完成"

# 安装根目录依赖
log_info "安装根目录依赖..."
cd "$PROJECT_ROOT"
if [[ -f "package.json" ]]; then
    npm install
    log_success "根目录依赖安装完成"
fi

# 复制环境变量文件
log_info "设置环境变量文件..."
if [[ ! -f "$PROJECT_ROOT/.env" ]]; then
    cp "$DEPS_DIR/config/.env.example" "$PROJECT_ROOT/.env"
    log_success "已创建 .env 文件，请根据需要修改配置"
else
    log_warning ".env 文件已存在，跳过创建"
fi

# 安装 pre-commit hooks
if command -v pre-commit &> /dev/null; then
    log_info "安装 pre-commit hooks..."
    cd "$PROJECT_ROOT"
    pre-commit install
    log_success "pre-commit hooks 安装完成"
else
    log_warning "pre-commit 未安装，跳过 hooks 安装"
fi

log_success "所有依赖安装完成！"
log_info "下一步："
log_info "1. 编辑 .env 文件配置数据库等信息"
log_info "2. 运行 'make dev' 启动开发环境"
log_info "3. 或运行 'make docker-up' 使用 Docker 启动"
