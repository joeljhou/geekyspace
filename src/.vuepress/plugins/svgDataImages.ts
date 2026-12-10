import type { Plugin } from "vuepress/core";

const svgDataUrl = /^data:image\/svg\+xml(?:;[^,]*)?,/i;

const skipWhitespace = (source: string, pos: number, end: number): number => {
    while (pos < end && " \t\n".includes(source[pos])) pos++;
    return pos;
};

export const svgDataImagesPlugin = (): Plugin => ({
    name: "svg-data-images",
    extendsMarkdown(md) {
        // 只在图片语法中接受 SVG data URL，普通链接继续使用默认校验。
        md.inline.ruler.before("image", "svg_data_image", (state, silent) => {
            const { src, pos, posMax } = state;
            if (!src.startsWith("![", pos)) return false;

            const labelEnd = md.helpers.parseLinkLabel(state, pos + 1, false);
            if (labelEnd < 0 || src[labelEnd + 1] !== "(") return false;

            const destinationStart = skipWhitespace(src, labelEnd + 2, posMax);
            const destination = md.helpers.parseLinkDestination(src, destinationStart, posMax);
            if (!destination.ok || !svgDataUrl.test(destination.str)) return false;

            let end = skipWhitespace(src, destination.pos, posMax);
            let title = "";
            if (end > destination.pos && src[end] !== ")") {
                const parsedTitle = md.helpers.parseLinkTitle(src, end, posMax);
                if (!parsedTitle.ok) return false;
                title = parsedTitle.str;
                end = skipWhitespace(src, parsedTitle.pos, posMax);
            }
            if (end >= posMax || src[end] !== ")") return false;

            if (!silent) {
                const alt = src.slice(pos + 2, labelEnd);
                const token = state.push("image", "img", 0);
                // 产出标准 image token，继续使用 VuePress 和主题的图片渲染规则。
                const url = md.normalizeLink(destination.str.replace(/^data:/i, "data:"));
                token.attrs = [["src", url], ["alt", ""]];
                token.content = alt;
                token.children = [];
                md.inline.parse(alt, md, state.env, token.children);
                if (title) token.attrSet("title", title);
            }

            state.pos = end + 1;
            return true;
        });
    },
});
