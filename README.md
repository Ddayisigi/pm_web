# 王逸啸 PM 作品集

这是独立于旧版 `pm-portfolio-site` 的新版 React 作品集，围绕产品案例、技术落地与个人能力叙事重新搭建，视觉语言参考了 Lumina 风格并做了本地化改造。

## 本地启动

```powershell
npm install
npm run dev
```

打开 [http://localhost:5175/](http://localhost:5175/)。

## 常用命令

```powershell
npm run dev
npm run build
npm run preview
npm run lint
```

## 页面结构

- 首页：个人定位、精选统计、联系方式入口、动态背景
- 产品案例：扇形卡片切换、案例拆解、指标与决策信息
- 前端作品：作为技术落地能力证明保留展示
- 产品思考：按 PM 面试讲述逻辑组织能力地图
- 简历：教育、项目经历、技能标签与联系方式

## GitHub Actions 自动部署

仓库内已提供 `.github/workflows/deploy-github-pages.yml`。

使用方式：

1. 把项目推送到 GitHub 仓库。
2. 进入仓库 `Settings -> Pages`。
3. 在 `Build and deployment` 中选择 `GitHub Actions`。
4. 推送到 `main` 分支，或手动运行一次 `Deploy To GitHub Pages` 工作流。

部署成功后，站点通常会发布到：

```text
https://<你的 GitHub 用户名>.github.io/<仓库名>/
```

因为当前 `vite.config.ts` 已设置 `base: "./"`，所以不需要再额外修改仓库名路径。
