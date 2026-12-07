import type { Plugin } from "vuepress/core";

const calloutHeader = /^\[!([a-z\d_-]+)\]([+-])?(?:[ \t]+(.*))?$/i;

// 复用 Hope 的提示容器配色，别名沿用对应类型的配色。
const calloutVariants = new Map(Object.entries({
    note: "note", quote: "note", cite: "note",
    abstract: "info", summary: "info", tldr: "info", info: "info", todo: "info",
    tip: "tip", hint: "tip", important: "tip", success: "tip", check: "tip", done: "tip",
    question: "warning", help: "warning", faq: "warning",
    warning: "warning", caution: "warning", attention: "warning",
    failure: "caution", fail: "caution", missing: "caution", danger: "caution", error: "caution", bug: "caution",
    example: "important",
}));

export const obsidianCalloutsPlugin = (): Plugin => ({
    name: "obsidian-callouts",
    extendsMarkdown(md) {
        // 只消费引用块的首行，正文仍由 Markdown-It 的标准规则解析。
        md.block.ruler.before("table", "obsidian_callout_title", (state, startLine, _endLine, silent) => {
            const quote = state.tokens.at(-1);
            if (quote?.type !== "blockquote_open" || quote.map?.[0] !== startLine ||
                state.sCount[startLine] - state.blkIndent >= 4) return false;

            const start = state.bMarks[startLine] + state.tShift[startLine];
            const match = calloutHeader.exec(state.src.slice(start, state.eMarks[startLine]).trimEnd());
            if (!match) return false;
            if (silent) return true;

            const [, identifier, fold, title] = match;
            const type = identifier.toLowerCase();
            quote.tag = fold ? "details" : "div";
            quote.attrJoin("class", `hint-container ${calloutVariants.get(type) ?? "note"}`);
            quote.attrSet("data-callout", type);
            if (fold === "+") quote.attrSet("open", "");

            const titleTag = fold ? "summary" : "p";
            const titleOpen = state.push("obsidian_callout_title_open", titleTag, 1);
            titleOpen.attrSet("class", "hint-container-title");
            const inline = state.push("inline", "", 0);
            inline.content = title?.trimStart() || type[0].toUpperCase() + type.slice(1);
            inline.map = [startLine, startLine + 1];
            inline.children = [];
            state.push("obsidian_callout_title_close", titleTag, -1);
            state.line = startLine + 1;
            return true;
        });

        // 引用规则创建闭合 token 时，仍使用 blockquote 标签。按嵌套顺序配对。
        md.core.ruler.after("block", "obsidian_callout_tags", (state) => {
            const tags: string[] = [];
            for (const token of state.tokens) {
                if (token.type === "blockquote_open") tags.push(token.tag);
                else if (token.type === "blockquote_close") token.tag = tags.pop() ?? token.tag;
            }
        });
    },
});
