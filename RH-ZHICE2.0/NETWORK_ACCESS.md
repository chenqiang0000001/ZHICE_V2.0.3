# 瑞辉智测平台 - 网络访问配置

## 🌐 外部设备访问配置

本文档说明如何配置项目，让局域网内的其他设备也能访问瑞辉智测平台。

## 📋 已配置的网络访问

### 1. Docker Compose 端口绑定

所有服务都已配置为绑定到 `0.0.0.0`，允许外部访问：

```yaml
# 生产环境 (docker-compose.yml)
services:
  db:
    ports:
      - "0.0.0.0:5432:5432"  # PostgreSQL
  redis:
    ports:
      - "0.0.0.0:6379:6379"  # Redis
  backend:
    ports:
      - "0.0.0.0:8000:8000"  # Django API
  frontend:
    ports:
      - "0.0.0.0:3000:80"    # React 前端
  nginx:
    ports:
      - "0.0.0.0:80:80"      # HTTP
      - "0.0.0.0:443:443"    # HTTPS

# 开发环境 (docker-compose.dev.yml)
# 相同的端口配置
```

### 2. Django 后端配置

- **ALLOWED_HOSTS**: 设置为 `*`，允许所有主机访问
- **CORS**: 启用跨域访问
- **服务器绑定**: `0.0.0.0:8000`

### 3. React 前端配置

Vite 开发服务器配置：
```typescript
server: {
  host: '0.0.0.0',  // 允许外部访问
  port: 3000,       // 指定端口
  cors: true,       // 启用 CORS
}
```

## 🚀 启动服务

### 方式一：Docker 开发环境（推荐）

```bash
# 启动开发环境
make docker-dev

# 查看服务状态
docker-compose -f docker-compose.dev.yml ps

# 查看日志
make docker-dev-logs
```

### 方式二：Docker 生产环境

```bash
# 启动生产环境
make docker-up

# 查看服务状态
docker-compose ps

# 查看日志
make docker-logs
```

### 方式三：本地开发

```bash
# 安装依赖
make install

# 启动服务
make dev
```

## 🌍 访问地址

假设您的主机 IP 地址是 `192.168.1.100`，其他设备可以通过以下地址访问：

### 开发环境访问地址

| 服务 | 地址 | 说明 |
|------|------|------|
| **前端应用** | `http://192.168.1.100:3000` | React 前端界面 |
| **后端 API** | `http://192.168.1.100:8000` | Django REST API |
| **API 文档** | `http://192.168.1.100:8000/swagger/` | Swagger API 文档 |
| **管理后台** | `http://192.168.1.100:8000/admin/` | Django 管理界面 |
| **数据库** | `192.168.1.100:5432` | PostgreSQL 数据库 |
| **缓存** | `192.168.1.100:6379` | Redis 缓存 |

### 生产环境访问地址

| 服务 | 地址 | 说明 |
|------|------|------|
| **主应用** | `http://192.168.1.100` | Nginx 反向代理 |
| **前端应用** | `http://192.168.1.100:3000` | React 前端界面 |
| **后端 API** | `http://192.168.1.100:8000` | Django REST API |
| **HTTPS** | `https://192.168.1.100` | SSL 加密访问 |

## 🔍 获取主机 IP 地址

### Windows
```cmd
ipconfig
# 查找 "IPv4 地址" 或 "IP Address"
```

### Linux/macOS
```bash
# 方式一
ip addr show
# 或
ifconfig

# 方式二
hostname -I

# 方式三
curl ifconfig.me
```

### Docker 环境中
```bash
# 在容器内查看
docker exec -it <container_name> hostname -i

# 查看 Docker 网络
docker network ls
docker network inspect bridge
```

## 🔧 网络配置检查

### 1. 防火墙设置

确保防火墙允许相应端口：

**Windows 防火墙:**
```cmd
# 允许端口 3000, 8000, 80, 443
netsh advfirewall firewall add rule name="RH-ZHICE Frontend" dir=in action=allow protocol=TCP localport=3000
netsh advfirewall firewall add rule name="RH-ZHICE Backend" dir=in action=allow protocol=TCP localport=8000
netsh advfirewall firewall add rule name="RH-ZHICE HTTP" dir=in action=allow protocol=TCP localport=80
netsh advfirewall firewall add rule name="RH-ZHICE HTTPS" dir=in action=allow protocol=TCP localport=443
```

**Linux 防火墙 (ufw):**
```bash
sudo ufw allow 3000
sudo ufw allow 8000
sudo ufw allow 80
sudo ufw allow 443
```

### 2. 端口占用检查

```bash
# Windows
netstat -an | findstr :3000
netstat -an | findstr :8000

# Linux/macOS
netstat -tlnp | grep :3000
netstat -tlnp | grep :8000
# 或
lsof -i :3000
lsof -i :8000
```

### 3. 服务状态检查

```bash
# 检查 Docker 服务状态
docker-compose ps

# 检查容器日志
docker-compose logs frontend
docker-compose logs backend

# 测试端口连通性
telnet 192.168.1.100 3000
telnet 192.168.1.100 8000
```

## 🛠️ 故障排除

### 1. 无法访问前端 (端口 3000)

```bash
# 检查 Vite 配置
cat frontend/project-bolt-sb1-mgmhzuwz/project/vite.config.ts

# 检查容器状态
docker-compose logs frontend

# 重启前端服务
docker-compose restart frontend
```

### 2. 无法访问后端 API (端口 8000)

```bash
# 检查 Django 设置
echo $ALLOWED_HOSTS

# 检查容器状态
docker-compose logs backend

# 重启后端服务
docker-compose restart backend
```

### 3. 跨域问题 (CORS)

确保 `.env` 文件包含：
```env
CORS_ALLOW_ALL_ORIGINS=True
CORS_ALLOW_CREDENTIALS=True
ALLOWED_HOSTS=*
```

### 4. 网络连接测试

```bash
# 从其他设备测试连接
curl http://192.168.1.100:8000/api/health/
curl http://192.168.1.100:3000

# 检查网络路由
ping 192.168.1.100
traceroute 192.168.1.100
```

## 📱 移动设备访问

移动设备（手机、平板）也可以通过相同的地址访问：

1. 确保移动设备连接到同一 WiFi 网络
2. 在浏览器中输入：`http://192.168.1.100:3000`
3. 如果无法访问，检查路由器设置是否启用了 AP 隔离

## 🔒 安全注意事项

1. **生产环境**: 不要使用 `ALLOWED_HOSTS=*`，应指定具体域名
2. **防火墙**: 仅开放必要的端口
3. **HTTPS**: 生产环境建议启用 SSL 证书
4. **访问控制**: 考虑添加身份验证和授权机制

## 📞 技术支持

如果遇到网络访问问题，请检查：

1. ✅ 主机 IP 地址是否正确
2. ✅ 防火墙是否允许相应端口
3. ✅ 服务是否正常启动
4. ✅ 网络连接是否正常
5. ✅ 端口是否被其他程序占用

---

**现在您的瑞辉智测平台已经配置为允许局域网内的其他设备访问！** 🎉
