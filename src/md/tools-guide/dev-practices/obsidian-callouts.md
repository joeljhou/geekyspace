---
title: Obsidian 标注用法与示例
shortTitle: Obsidian 标注
description: 用可复制的 Markdown 示例演示 Obsidian 标注的自定义标题、折叠、嵌套、内置类型和别名。
icon: article
cover:
author: 流浪码客
isOriginal: true
sticky: false
star: false
date: 2026-12-07
category: 开发实践
tags:
  - obsidian
  - Markdown
  - 标注
article: false
comment: false
---

Obsidian 标注（Callouts）可以在引用块中突出提示、警告和补充说明。下面的示例可以直接复制到 Obsidian，也能在本站渲染。本站沿用 VuePress Theme Hope 的提示容器样式，不同类型可能共用一种配色。详见 [Obsidian 中文帮助](https://obsidian.md/zh/help/callouts)。

## 基本语法

在引用块首行写 `> [!类型]`，后面可以接自定义标题。省略标题时会使用类型名，省略正文也能渲染标注。

```markdown
> [!info] 阅读提示
> 正文可以使用 **加粗**、`行内代码` 和 Markdown 链接。
```

> [!info] 阅读提示
> 正文可以使用 **加粗**、`行内代码` 和 [Markdown 链接](#内置类型)。

> [!tip] 只有标题，没有正文

> [!note] 富文本正文
> 1. 列表和代码块都可以放在标注里。
> 2. 空行上也保留 `>`，让后面的内容仍属于这个标注。
>
> ```js
> const message = 'Hello, callout!';
> console.log(message);
> ```

## 可折叠标注

类型后紧跟 `-` 表示默认收起，紧跟 `+` 表示默认展开。点击标题可以切换状态。

> [!faq]- 默认收起：点击展开答案
> 这段文字在首次加载时应当隐藏。

> [!tip]+ 默认展开：点击收起正文
> 这段文字在首次加载时应当可见。

## 嵌套标注

每增加一级嵌套，就在行首多加一层 `>`。

> [!question] 第一层：问题
> 这里是外层正文。
>
> > [!todo] 第二层：待办
> > 确认内层标注有自己的边框和标题。
> >
> > > [!example] 第三层：示例
> > > 这里是最内层正文。

## 内置类型

下面展示 Obsidian 的 13 种内置类型。每个示例都省略了自定义标题，便于对照默认标题和样式。

> [!note]
> 记录值得留存的要点。

> [!abstract]
> 用一句话概括主要内容。

> [!info]
> 补充读者可能需要的背景信息。

> [!todo]
> 列出下一步要做的事。

> [!tip]
> 分享一个可以省下几步的小技巧。

> [!success]
> 确认操作已完成，结果符合预期。

> [!question]
> 提出一个还需要确认的问题。

> [!warning]
> 提醒读者继续前先检查前提条件。

> [!failure]
> 说明哪一步没有达到预期。

> [!danger]
> 提醒读者留意不可逆的操作。

> [!bug]
> 记录一个已知问题及其表现。

> [!example]
> 给出一个可以直接对照的例子。

> [!quote]
> 摘录一段值得记下的话。

## 别名

别名应与对应的内置类型使用相同的样式。下面用仅标题的标注逐个对照。

> [!summary] `summary` → `abstract`

> [!tldr] `tldr` → `abstract`

> [!hint] `hint` → `tip`

> [!important] `important` → `tip`

> [!check] `check` → `success`

> [!done] `done` → `success`

> [!help] `help` → `question`

> [!faq] `faq` → `question`

> [!caution] `caution` → `warning`

> [!attention] `attention` → `warning`

> [!fail] `fail` → `failure`

> [!missing] `missing` → `failure`

> [!error] `error` → `danger`

> [!cite] `cite` → `quote`

## 大小写与回退

> [!TIP] 大写标识符
> 类型标识符不区分大小写，这里的样式应与 `tip` 一致。

> [!custom-question-type] 未配置的自定义类型
> 未配置自定义样式时，这里应回退到 `note` 的样式。

> 这是一段普通引用，没有 `[!类型]` 首行，不应渲染成标注。
