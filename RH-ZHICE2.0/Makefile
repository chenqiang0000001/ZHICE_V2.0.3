.PHONY: help install dev build test lint format clean docker-build docker-up docker-down sync

# 默认目标
help:
	@echo "瑞辉智测平台 - 可用命令:"
	@echo "  install     - 安装开发环境依赖"
	@echo "  install-prod - 安装生产环境依赖"
	@echo "  dev         - 启动开发环境"
	@echo "  build       - 构建前端项目"
	@echo "  test        - 运行所有测试"
	@echo "  lint        - 代码检查"
	@echo "  format      - 代码格式化"
	@echo "  clean       - 清理临时文件"
	@echo "  update      - 更新开发环境依赖"
	@echo "  update-prod - 更新生产环境依赖"
	@echo "  sync        - 同步统一依赖到各目录"
	@echo "  network-info - 显示网络访问信息"
	@echo "  quick-start - 一键启动 (Docker 开发环境)"
	@echo "  docker-build - 构建生产环境 Docker 镜像"
	@echo "  docker-up   - 启动生产环境 Docker 容器"
	@echo "  docker-down - 停止 Docker 容器"
	@echo "  docker-dev  - 启动开发环境 Docker 容器"

# 安装依赖
install:
	@echo "使用统一依赖管理安装..."
	chmod +x dependencies/scripts/install.sh
	./dependencies/scripts/install.sh dev

install-prod:
	@echo "安装生产环境依赖..."
	chmod +x dependencies/scripts/install.sh
	./dependencies/scripts/install.sh

# 启动开发环境
dev:
	@echo "启动开发环境..."
	npm run dev

# 构建项目
build:
	@echo "构建前端项目..."
	npm run build

# 运行测试
test:
	@echo "运行后端测试..."
	cd backend && python -m pytest
	@echo "运行前端测试..."
	cd frontend/project-bolt-sb1-mgmhzuwz/project && npm test

# 代码检查
lint:
	@echo "后端代码检查..."
	cd backend && flake8 . && black --check . && isort --check-only .
	@echo "前端代码检查..."
	cd frontend/project-bolt-sb1-mgmhzuwz/project && npm run lint

# 代码格式化
format:
	@echo "后端代码格式化..."
	cd backend && black . && isort .
	@echo "前端代码格式化..."
	cd frontend/project-bolt-sb1-mgmhzuwz/project && npm run lint -- --fix

# 清理临时文件
clean:
	@echo "使用统一清理脚本..."
	chmod +x dependencies/scripts/clean.sh
	./dependencies/scripts/clean.sh

# 更新依赖
update:
	@echo "更新开发环境依赖..."
	chmod +x dependencies/scripts/update.sh
	./dependencies/scripts/update.sh dev

update-prod:
	@echo "更新生产环境依赖..."
	chmod +x dependencies/scripts/update.sh
	./dependencies/scripts/update.sh

# Docker 相关命令
docker-build:
	@echo "构建 Docker 镜像..."
	docker-compose -f dependencies/docker/compose/docker-compose.yml build

docker-up:
	@echo "启动生产环境 Docker 容器..."
	docker-compose -f dependencies/docker/compose/docker-compose.yml up -d

docker-down:
	@echo "停止 Docker 容器..."
	docker-compose -f dependencies/docker/compose/docker-compose.yml down

docker-dev:
	@echo "启动开发环境 Docker 容器..."
	docker-compose -f dependencies/docker/compose/docker-compose.dev.yml up -d

docker-dev-down:
	@echo "停止开发环境 Docker 容器..."
	docker-compose -f dependencies/docker/compose/docker-compose.dev.yml down

docker-logs:
	@echo "查看生产环境 Docker 日志..."
	docker-compose -f dependencies/docker/compose/docker-compose.yml logs -f

docker-dev-logs:
	@echo "查看开发环境 Docker 日志..."
	docker-compose -f dependencies/docker/compose/docker-compose.dev.yml logs -f

# 数据库相关
migrate:
	@echo "运行数据库迁移..."
	cd backend && python manage.py migrate

makemigrations:
	@echo "创建数据库迁移..."
	cd backend && python manage.py makemigrations

# 创建超级用户
createsuperuser:
	@echo "创建超级用户..."
	cd backend && python manage.py createsuperuser

# 收集静态文件
collectstatic:
	@echo "收集静态文件..."
	cd backend && python manage.py collectstatic --noinput

# 安装 pre-commit hooks
install-hooks:
	@echo "安装 pre-commit hooks..."
	pre-commit install

# 同步依赖文件
sync:
	@echo "同步统一依赖文件到各目录..."
	chmod +x dependencies/scripts/sync.sh
	./dependencies/scripts/sync.sh

# 一键启动 (推荐)
quick-start:
	@echo "=== 瑞辉智测平台 - 一键启动 ==="
	@echo ""
	@echo "正在启动 Docker 开发环境..."
	@$(MAKE) docker-dev
	@echo ""
	@echo "启动完成！正在显示访问信息..."
	@$(MAKE) network-info
	@echo ""
	@echo "🎉 服务已启动！请使用上述地址访问应用"

# 显示网络访问信息
network-info:
	@echo "=== 瑞辉智测平台 - 网络访问信息 ==="
	@echo ""
	@echo "本机 IP 地址:"
	@powershell -Command "(Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias 'Wi-Fi*','以太网*' | Where-Object {$$_.IPAddress -notlike '169.254.*' -and $$_.IPAddress -ne '127.0.0.1'}).IPAddress"
	@echo ""
	@echo "服务访问地址 (请将 IP 替换为上面显示的地址):"
	@echo "  前端应用: http://YOUR_IP:3000"
	@echo "  后端 API: http://YOUR_IP:8000"
	@echo "  API 文档: http://YOUR_IP:8000/swagger/"
	@echo "  管理后台: http://YOUR_IP:8000/admin/"
	@echo ""
	@echo "详细配置请查看: NETWORK_ACCESS.md"
