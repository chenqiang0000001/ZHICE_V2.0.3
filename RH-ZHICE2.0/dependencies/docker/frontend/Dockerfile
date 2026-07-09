# ============================================================================
# 瑞辉智测平台 - 前端生产环境 Docker 镜像
# ============================================================================

# 构建阶段
FROM node:18-alpine AS builder

WORKDIR /app

# 复制依赖文件
COPY dependencies/nodejs/package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制源代码
COPY frontend/project-bolt-sb1-mgmhzuwz/project/ ./

# 构建应用
RUN npm run build

# 生产阶段
FROM nginx:alpine

# 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制 nginx 配置
COPY dependencies/docker/frontend/nginx.conf /etc/nginx/conf.d/default.conf

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

# 暴露端口
EXPOSE 80

# 启动 nginx
CMD ["nginx", "-g", "daemon off;"]
