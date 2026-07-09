#!/bin/bash
# ============================================================================
# 瑞辉智测平台 - 依赖清理脚本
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

log_info "开始清理项目依赖和缓存..."

# 清理 Python 缓存
log_info "清理 Python 缓存..."
cd "$PROJECT_ROOT"

find . -type f -name "*.pyc" -delete
find . -type d -name "__pycache__" -delete
find . -type d -name "*.egg-info" -exec rm -rf {} + 2>/dev/null || true

if [[ -d ".pytest_cache" ]]; then
    rm -rf .pytest_cache
fi

if [[ -d "htmlcov" ]]; then
    rm -rf htmlcov
fi

if [[ -f ".coverage" ]]; then
    rm -f .coverage
fi

log_success "Python 缓存清理完成"

# 清理 Node.js 缓存
log_info "清理 Node.js 缓存..."

# 清理前端项目
if [[ -d "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project/node_modules" ]]; then
    rm -rf "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project/node_modules"
fi

if [[ -d "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project/dist" ]]; then
    rm -rf "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project/dist"
fi

if [[ -d "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project/.vite" ]]; then
    rm -rf "$PROJECT_ROOT/frontend/project-bolt-sb1-mgmhzuwz/project/.vite"
fi

# 清理根目录
if [[ -d "$PROJECT_ROOT/node_modules" ]]; then
    rm -rf "$PROJECT_ROOT/node_modules"
fi

# 清理 npm 缓存
if command -v npm &> /dev/null; then
    npm cache clean --force
fi

log_success "Node.js 缓存清理完成"

# 清理 Docker 相关
if command -v docker &> /dev/null; then
    log_info "清理 Docker 缓存..."
    
    # 停止并删除容器
    docker-compose -f "$PROJECT_ROOT/docker-compose.yml" down --remove-orphans 2>/dev/null || true
    docker-compose -f "$PROJECT_ROOT/docker-compose.dev.yml" down --remove-orphans 2>/dev/null || true
    
    # 清理未使用的镜像
    docker image prune -f
    
    # 清理构建缓存
    docker builder prune -f
    
    log_success "Docker 缓存清理完成"
fi

# 清理日志文件
log_info "清理日志文件..."
find "$PROJECT_ROOT" -name "*.log" -type f -delete 2>/dev/null || true

# 清理临时文件
log_info "清理临时文件..."
find "$PROJECT_ROOT" -name ".DS_Store" -type f -delete 2>/dev/null || true
find "$PROJECT_ROOT" -name "Thumbs.db" -type f -delete 2>/dev/null || true
find "$PROJECT_ROOT" -name "*.tmp" -type f -delete 2>/dev/null || true

log_success "所有缓存和临时文件清理完成！"

# 显示清理后的磁盘空间
if command -v du &> /dev/null; then
    log_info "项目目录大小: $(du -sh "$PROJECT_ROOT" | cut -f1)"
fi
