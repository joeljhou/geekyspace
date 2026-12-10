// client.ts   ---> 客户端配置文件
// @ts-ignore
import {defineGiscusConfig} from 'vuepress-plugin-comment2/client'
// @ts-ignore
import {defineClientConfig} from "vuepress/client";
import {definePhotoSwipeConfig} from "@vuepress/plugin-photo-swipe/client";

/**
 * // 设置评论插件Giscus客户端选项：https://giscus.app/zh-CN
 */
defineGiscusConfig({
    repo: 'joeljhou/geekyspace',
    repoId: 'R_kgDOK4fo4g',
    category: 'Announcements',
    categoryId: 'DIC_kwDOK4fo4s4Cd4Y9',
    mapping: 'title'
})

export default defineClientConfig({
    // 解决百度统计单页面应用无法统计的问题
    enhance({app, router, siteData}) {
        router.beforeEach((to, from, next) => {
            // @ts-ignore
            if (typeof _hmt != "undefined") {
                if (to.path && to.fullPath !== from.fullPath) {
                    // @ts-ignore
                    _hmt.push(["_trackPageview", to.fullPath]);
                }
            }

            next();
        });
    },
    setup() {
    },
    rootComponents: [],
})

// 内嵌 SVG 的放大预览
const isSvgDataImage = (src?: string) => /^data:image\/svg\+xml[;,]/i.test(src ?? "");
definePhotoSwipeConfig({
    initialZoomLevel({itemData, elementSize, panAreaSize, fit}) {
        if (!isSvgDataImage(itemData.src) || !elementSize || !panAreaSize) return fit;
        const {x: width, y: height} = elementSize;
        const {x: availableWidth, y: availableHeight} = panAreaSize;
        if (Math.min(width, height, availableWidth, availableHeight) <= 0) return fit;
        // 等比放大，给预览边距和工具栏留空间。
        return Math.min(availableWidth * 0.95 / width, availableHeight * 0.86 / height);
    },
    secondaryZoomLevel: ({itemData, initial}) => isSvgDataImage(itemData.src) ? initial * 2 : 0, // 0 沿用默认缩放
});
