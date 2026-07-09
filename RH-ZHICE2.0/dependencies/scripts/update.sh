#!/bin/bash
# ============================================================================
# 瑞辉智测平台 - 依赖更新脚本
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

log_info "开始更新项目依赖..."

# 更新 Python 依赖
log_info "更新 Python 依赖..."
cd "$PROJECT_ROOT"

if [[ "$1" == "dev" ]]; then
    pip install --upgrade -r "$DEPS_DIR/python/requirements-dev.txt"
else
    pip install --upgrade -r "$DEPS_DIR/python/requirements.txt"
fi

log_success "Python 依赖更新完成"

# 更新 Node.js 依赖
log_info "更新 Node.js 依赖..."
cd "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project"

# 更新 package.json
cp "$DEPS_DIR/nodejs/package.json" ./package.json

# 更新依赖
npm update

log_success "Node.js 依赖更新完成"

# 更新根目录依赖
if [[ -f "$PROJECT_ROOT/package.json" ]]; then
    log_info "更新根目录依赖..."
    cd "$PROJECT_ROOT"
    npm update
    log_success "根目录依赖更新完成"
fi

# 更新 pre-commit hooks
if command -v pre-commit &> /dev/null; then
    log_info "更新 pre-commit hooks..."
    cd "$PROJECT_ROOT"
    pre-commit autoupdate
    log_success "pre-commit hooks 更新完成"
fi

log_success "所有依赖更新完成！"
