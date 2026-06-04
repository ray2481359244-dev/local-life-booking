# 本地生活服务预约与商家管理系统

面向美甲、私教、摄影、家政等本地门店的预约下单与商家管理系统。项目包含移动端预约入口、商家后台、订单流转、服务管理、客户管理、员工权限、经营看板、数据库脚本和 Apifox 可导入接口文档。

## 技术栈

- Vue3 + TypeScript + Vite
- Vue Router + Pinia
- Element Plus + ECharts
- Express + Zod + JWT
- MySQL schema/seed scripts

## 启动

线上演示地址：

```txt
https://ray2481359244-dev.github.io/local-life-booking/
```

GitHub Pages 版本使用前端演示数据，适合简历和作品案例展示；本地开发版本仍然包含 Express API。

推荐在 VS Code 里打开本目录，然后运行：

```bash
npm.cmd run dev
```

如果你的 PowerShell 遇到脚本执行策略或 PATH 问题，直接运行：

```bash
.\start-dev.cmd
```

启动后访问：

- 商家后台：http://localhost:5173/admin/dashboard
- 用户预约页：http://localhost:5173/mobile
- API 健康检查：http://localhost:4000/api/health

默认登录账号：

```txt
账号：admin
密码：123456
```

## Apifox

在 Apifox 中选择导入 OpenAPI 文件：

```txt
docs/apifox-openapi.json
```

导入后把环境地址设置为：

```txt
http://localhost:4000/api
```

## 数据库

MySQL 脚本在：

```txt
database/schema.sql
database/seed.sql
```

当前 API 使用内置演示数据，便于直接运行和展示。后续可以把 `server/store.ts` 替换为 MySQL Repository，把这些表作为持久化数据源。

## 简历描述

本项目实现了本地生活商家的预约下单与后台运营管理，包含移动端预约、服务项目配置、订单状态流转、客户沉淀、员工角色展示和经营数据可视化。前端基于 Vue3 + TypeScript 进行组件化开发，结合 Pinia 管理登录态，使用 ECharts 完成运营看板；后端基于 Express 提供 RESTful API，并配套 MySQL 表结构和 Apifox 接口文档。
