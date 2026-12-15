# 隐藏会话时间

[English](README.md) | 简体中文

一个很小的 DeepSeek Harness 插件：隐藏侧栏会话行末尾的相对时间（如“15 分钟”“20 小时”），让侧栏只显示会话标题。

## 功能

- 隐藏侧栏会话行末尾的相对时间戳。
- 保留会话标题、待处理状态文字、置顶标记、悬停操作、拖拽和排序。
- 只添加一条限定范围的 CSS 规则，没有运行时依赖，也没有构建步骤。
- 没有额外设置：在**插件**页关闭**隐藏会话时间**即可恢复时间，重新打开则再次隐藏。
- 会话悬停卡片中的相对时间不受影响。

## 安装

已在 DeepSeek Harness **0.3.0-rc.2** 上测试。

打开**插件** → **添加插件**，填入本仓库地址：

`https://github.com/savebees/dsh-hide-session-time`

然后在已安装插件中启用**隐藏会话时间**。插件安装后对所有工作区 workspace 都生效。

## 工作原理

`client.js` 在插件启动时添加一个 `<style>` 元素，停用时将其移除。规则只有：

```css
[data-row-key^="session:"] [class*="_timestamp"] {
  display: none !important;
}
```

只有相对时间标签带生成的 `_timestamp` 类。待处理状态文字与时间共用同一个容器，但不带这个类，因此仍然显示。

选择器依赖侧栏的 `data-row-key` 属性和生成的 `_timestamp` 类名后缀。本插件会跟随 DeepSeek Harness 的界面变化持续适配。更新方式：在**插件**页移除旧版本，再按上方步骤重新安装即可。

## 版本规范

本项目遵循[语义化版本](https://semver.org/lang/zh-CN/)。当前发布版本为 **1.0.0**；变更记录见 [CHANGELOG.md](CHANGELOG.md)，发布流程见 [RELEASING.md](RELEASING.md)。

## 许可证

[MIT](LICENSE)
