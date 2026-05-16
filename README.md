# 人员管理系统 (Department & User Management)

## 🛠 技术栈
- Frontend: Vue 3 + Vite + Layui-Vue
- Backend: Node.js (Express)
- Database: MySQL 8.0
- ORM: Prisma

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在根目录执行：`docker compose up --build`
3. 等待容器启动完成...

## 🔗 服务地址 (Services)
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Database: localhost:3307 (user: root / pass: 123456)

## 🧪 测试账号
- Admin: admin / 123456 (提示已标记在登录页)

## 📋 功能说明
1. **登录**: 默认页为登录页，验证后进入主页。
2. **部门树**: 左侧显示部门树，无连接线风格。点击节点加载子节点。
3. **人员表**: 点击部门节点，右侧加载对应部门人员。
4. **人员选择**: 勾选表格复选框，人员自动添加到右侧“已选人员”列表。