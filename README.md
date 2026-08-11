# ewt_rule

`ewt_rule` 是面向「升学e网通」的 [GKD](https://github.com/gkd-kit/gkd) 规则订阅，应用包名：`com.mistong.ewt360`。

## 订阅地址

在 GKD 中通过「订阅」添加以下地址：

```txt
https://fastly.jsdelivr.net/gh/zhangsanYYNB/ewt_rule@main/dist/gkd.json5
```

jsDelivr 有缓存，更新后可能需要几分钟才会刷新；若仍读到旧版本，可在浏览器打开以下地址清理缓存：

```txt
https://purge.jsdelivr.net/gh/zhangsanYYNB/ewt_rule@main/dist/gkd.json5
```

若该地址不可用，可依次尝试：

```txt
https://cdn.jsdelivr.net/gh/zhangsanYYNB/ewt_rule@main/dist/gkd.json5
https://ghproxy.net/https://raw.githubusercontent.com/zhangsanYYNB/ewt_rule/main/dist/gkd.json5
https://raw.githubusercontent.com/zhangsanYYNB/ewt_rule/main/dist/gkd.json5
```

## 当前规则

| Key | 名称                                     | 说明                                     |
| --- | ---------------------------------------- | ---------------------------------------- |
| 1   | 【ChangeMe】规则名称-2025-04-01 05:35:00 | 匹配启动页倒计时 `tv_time_countdown`     |
| 2   | [ChangeMe]规则名称-2025-04-01 05:35:00   | 匹配视频播放页 `tv_pass`                 |
| 3   | 返回任务列表按钮                         | 匹配视频播放结束页的「返回任务列表」按钮 |

前两条规则由 GKD 网页端审查工具生成，名称仍为 `ChangeMe` 占位符，匹配目标与快照已保留。

## 目录结构

- `src/apps/`：各应用的 GKD 规则，升学e网通规则位于 `com.mistong.ewt360.ts`
- `src/subscription.ts`：订阅元信息（id、名称、版本等）
- `src/globalGroups.ts`：全局规则
- `src/categories.ts`：规则分类
- `dist/`：构建产物，GKD 实际加载的订阅文件
- `scripts/`：校验与构建脚本

## 本地开发

需要 Node.js 22+ 与 pnpm 9+。

```sh
git clone https://github.com/zhangsanYYNB/ewt_rule.git
cd ewt_rule
pnpm install
pnpm check
pnpm build
```

- 修改规则后执行 `pnpm check` 校验。
- 执行 `pnpm build` 生成 `dist/gkd.json5`，并同步更新版本号与变更记录。
- 新增应用规则时，在 `src/apps/` 下新建 `包名.ts`。

## 发布

提交到 `main` 后，可在 GitHub Actions 中手动运行 `build_release` 工作流，构建并发布订阅产物。

## 注意

订阅 `id` 仍沿用订阅模板，正式对外发布前建议在 `src/subscription.ts` 中改为不会与其它订阅冲突的值。
