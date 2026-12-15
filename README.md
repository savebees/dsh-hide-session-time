# Hide session timestamps

English | [简体中文](README.zh.md)

A tiny DeepSeek Harness plugin that hides the relative time at the end of each sidebar session row, such as “15 min” or “20 hr”. The sidebar keeps only the session titles.

## What it does

- Hides the trailing relative timestamp in sidebar session rows.
- Keeps titles, pending-status labels, pin markers, hover actions, drag-and-drop, and sorting unchanged.
- Adds one scoped CSS rule, with no runtime dependencies or build step.
- Has no extra settings: turn **Hide session timestamps** off in **Plugins** to restore the times, and on to hide them again.
- Leaves the relative time in the session hover card untouched.

## Install

Tested with DeepSeek Harness **0.3.0-rc.2**.

Open **Plugins** → **Add plugin**, and enter this repository's URL or the absolute path of a local checkout. Keep **Hide session timestamps** enabled under installed plugins. (The npm package is not published yet.)

The plugin is installed at profile scope, so it applies to every workspace and session in that profile. Install it separately in another profile. To remove it, uninstall it from **Plugins**.

## How it works

`client.js` adds a `<style>` element when the plugin starts and removes it on cleanup. The rule is:

```css
[data-row-key^="session:"] [class*="_timestamp"] {
  display: none !important;
}
```

Only the relative-time label has the generated `_timestamp` class. Pending-status labels share the same box but not that class, so they stay visible.

The selector relies on the sidebar's `data-row-key` attribute and the generated `_timestamp` class suffix. A future DeepSeek Harness update that renames either would require updating the rule; until then the plugin can simply be disabled.

## Versioning

This project follows [Semantic Versioning](https://semver.org/). The current release is **1.0.0**; see [CHANGELOG.md](CHANGELOG.md) and [RELEASING.md](RELEASING.md).

## License

[MIT](LICENSE) © 2026 Zhixian He
