# 瑞辉智测平台 2.0

> 前后端分离一体化自动化测试平台，后端基于 Django + DRF，前端基于 React + TypeScript，支持多业务模块、定时任务、AI助手、日志与报告等企业级功能。

[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://python.org)
[![Django](https://img.shields.io/badge/Django-4.2+-green.svg)](https://djangoproject.com)
[![React](https://img.shields.io/badge/React-18+-61dafb.svg)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)](https://typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://docker.com)

## 📋 目录

- [系统要求](#系统要求)
- [快速开始](#快速开始)
- [一键启动](#一键启动)
- [项目结构](#项目结构)
- [环境配置](#环境配置)
- [开发环境搭建](#开发环境搭建)
- [Docker 部署](#docker-部署)
- [网络访问](#网络访问)
- [常用命令](#常用命令)
- [开发工具配置](#开发工具配置)
- [测试](#测试)
- [API 文档](#api-文档)
- [部署指南](#部署指南)
- [常见问题](#常见问题)
- [贡献指南](#贡献指南)

## 🔧 系统要求

- **Python**: 3.9+
- **Node.js**: 18+
- **PostgreSQL**: 13+
- **Redis**: 6+
- **Docker & Docker Compose**: 最新版本（可选但推荐）

## 🚀 快速开始

### 🎯 一键启动（最简单）

```bash
# 1. 克隆项目
git clone <repository-url>
cd RH-ZHICE2.0

# 2. 运行一键启动脚本
# Windows 用户
start.bat

# Linux/macOS 用户
chmod +x start.sh && ./start.sh

# PowerShell 用户
.\start.ps1

# 或使用 Makefile
make quick-start
```

### 方式一：Docker 一键启动（推荐）

```bash
# 1. 克隆项目
git clone <repository-url>
cd RH-ZHICE2.0

# 2. 启动开发环境
make docker-dev

# 3. 查看网络访问信息
make network-info

# 4. 访问应用
# 前端: http://localhost:3000 (或 http://YOUR_IP:3000)
# 后端: http://localhost:8000 (或 http://YOUR_IP:8000)
# API 文档: http://localhost:8000/swagger/
```

### 方式二：本地开发环境

```bash
# 1. 安装所有依赖
make install

# 2. 启动开发服务
make dev

# 3. 查看网络访问信息
make network-info

# 4. 访问应用
# 前端: http://localhost:3000 (或 http://YOUR_IP:3000)
# 后端: http://localhost:8000 (或 http://YOUR_IP:8000)
```

## 🎯 一键启动

瑞辉智测平台提供多种一键启动方式，让您能够快速启动整个测试平台。

### 📱 图形界面启动（推荐新手）

#### Windows 用户
- 双击 `start.bat` 文件
- 或在命令行运行：`.\start.bat`

#### Linux/macOS 用户
- 运行：`chmod +x start.sh && ./start.sh`

#### PowerShell 用户
- 运行：`.\start.ps1`

### ⚡ 命令行快速启动

```bash
# 最快启动方式
make quick-start

# 或使用 npm
npm run quick-start

# 查看所有启动选项
make help
```

### 🖥️ 启动脚本功能

- ✅ **自动环境检测**: 检测 Docker、Python、Node.js 等依赖
- ✅ **智能启动**: 根据环境自动选择最佳启动方式
- ✅ **友好界面**: 彩色交互式菜单，操作简单
- ✅ **错误处理**: 详细的错误提示和解决建议
- ✅ **网络配置**: 自动配置外部设备访问
- ✅ **桌面快捷方式**: 支持创建桌面快捷方式

### 🎮 启动选项

1. **🐳 Docker 一键启动** - 推荐，环境隔离，依赖自动管理
2. **💻 本地开发环境** - 直接访问源代码，调试方便
3. **🔧 仅安装依赖** - 首次设置或更新依赖
4. **🌐 显示网络信息** - 查看访问地址和网络配置
5. **🧹 清理环境** - 清理缓存和临时文件

> 📖 详细使用说明请查看 [QUICK_START.md](./QUICK_START.md)

## 🌐 网络访问

项目已配置为支持局域网内其他设备访问，包括手机、平板等移动设备。

### 📱 访问地址

| 服务 | 本地访问 | 网络访问 | 说明 |
|------|----------|----------|------|
| **前端应用** | `http://localhost:3000` | `http://YOUR_IP:3000` | React 用户界面 |
| **后端 API** | `http://localhost:8000` | `http://YOUR_IP:8000` | Django REST API |
| **API 文档** | `http://localhost:8000/swagger/` | `http://YOUR_IP:8000/swagger/` | Swagger 接口文档 |
| **管理后台** | `http://localhost:8000/admin/` | `http://YOUR_IP:8000/admin/` | Django 管理界面 |

### 🔍 获取本机 IP

```bash
# 查看网络访问信息
make network-info

# 或手动查看 IP 地址
# Windows
ipconfig

# Linux/macOS
ip addr show
# 或
ifconfig
```

### 📋 网络配置特性

- ✅ **跨设备访问**: 支持手机、平板、其他电脑访问
- ✅ **CORS 支持**: 已配置跨域资源共享
- ✅ **防火墙友好**: 使用标准端口，易于配置
- ✅ **Docker 网络**: 容器间网络自动配置
- ✅ **开发热重载**: 支持网络访问时的实时更新

> 📖 详细网络配置和故障排除请查看 [NETWORK_ACCESS.md](./NETWORK_ACCESS.md)
