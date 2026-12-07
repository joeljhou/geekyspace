import type { Plugin } from "vuepress/core";

const calloutHeaderPattern = /^\[!([a-z\d_-]+)\]([+-])?(?:[ \t]+(.*))?$/i;

interface CalloutType {
    kind: string;
    hopeVariant: string;
    aliases?: readonly string[];
}

const defaultCallout = { kind: "note", hopeVariant: "note" };

// kind 决定图标，hopeVariant 决定配色。别名复用同一个类型。
const calloutTypes: readonly CalloutType[] = [
    defaultCallout,
    { kind: "abstract", hopeVariant: "info", aliases: ["summary", "tldr"] },
    { kind: "info", hopeVariant: "info" },
    { kind: "todo", hopeVariant: "info" },
    { kind: "tip", hopeVariant: "tip", aliases: ["hint", "important"] },
    { kind: "success", hopeVariant: "tip", aliases: ["check", "done"] },
    { kind: "question", hopeVariant: "warning", aliases: ["help", "faq"] },
    { kind: "warning", hopeVariant: "warning", aliases: ["caution", "attention"] },
    { kind: "failure", hopeVariant: "caution", aliases: ["fail", "missing"] },
    { kind: "danger", hopeVariant: "caution", aliases: ["error"] },
    { kind: "bug", hopeVariant: "caution" },
    { kind: "example", hopeVariant: "important" },
    { kind: "quote", hopeVariant: "note", aliases: ["cite"] },
];

const calloutByIdentifier = new Map<string, CalloutType>();
for (const type of calloutTypes) {
    calloutByIdentifier.set(type.kind, type);
    for (const alias of type.aliases ?? []) calloutByIdentifier.set(alias, type);
}

export const obsidianCalloutsPlugin = (): Plugin => ({
    name: "obsidian-callouts",
    extendsMarkdown(md) {
        // Markdown-It 已进入引用块。先消费首行，正文继续走标准块级规则。
        md.block.ruler.before("table", "obsidian_callout_title", (state, startLine, _endLine, silent) => {
            const quote = state.tokens.at(-1);
            if (quote?.type !== "blockquote_open" || quote.map?.[0] !== startLine) return false;
            if (state.sCount[startLine] - state.blkIndent >= 4) return false;

            const start = state.bMarks[startLine] + state.tShift[startLine];
            const line = state.src.slice(start, state.eMarks[startLine]).trimEnd();
            const match = calloutHeaderPattern.exec(line);
            if (!match) return false;
            if (silent) return true;

            const [, identifier, fold, title] = match;
            const calloutName = identifier.toLowerCase();
            const { kind, hopeVariant } = calloutByIdentifier.get(calloutName) ?? defaultCallout;

            quote.tag = fold ? "details" : "div";
            quote.attrJoin("class", `hint-container ${hopeVariant}`);
            quote.attrSet("data-callout", calloutName);
            quote.attrSet("data-callout-kind", kind);
            if (fold === "+") quote.attrSet("open", "");

            const nextLine = startLine + 1;
            const titleTag = fold ? "summary" : "p";
            const titleOpen = state.push("obsidian_callout_title_open", titleTag, 1);
            titleOpen.attrSet("class", "hint-container-title");

            const inline = state.push("inline", "", 0);
            inline.content = title?.trimStart() || calloutName[0].toUpperCase() + calloutName.slice(1);
            inline.map = [startLine, nextLine];
            inline.children = [];
            state.push("obsidian_callout_title_close", titleTag, -1);

            state.line = nextLine;
            return true;
        });

        // 引用块规则生成闭合 token 后，让普通引用和嵌套标注都闭合对应的标签。
        md.core.ruler.after("block", "obsidian_callout_close", (state) => {
            const quoteTags: string[] = [];
            for (const token of state.tokens) {
                if (token.type === "blockquote_open") {
                    quoteTags.push(token.tag);
                } else if (token.type === "blockquote_close") {
                    token.tag = quoteTags.pop() ?? token.tag;
                }
            }
        });
    },
});
