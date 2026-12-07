import {arraySidebar} from "vuepress-theme-hope";

export const toolsGuide = arraySidebar([
    {text: "工具指南", link: "/md/tools-guide/"},
    {
        text: "安装激活", prefix: "activation/",
        collapsible: false,
        children: [
            {text: "Office 激活", link: "windows-office"},
            {text: "IDEA 激活", link: "idea"},
        ],
    },
    {
        text: "环境配置", prefix: "env-config/",
        collapsible: false,
        children: [
            {text: "Homebrew", icon: "macos", link: "homebrew"},
            {text: "SDKMAN", icon: "java", link: "sdkman"},
            {text: "NVM", icon: "nodejs", link: "nvm"},
            {text: "NRM", icon: "nodejs", link: "nrm"},
            {text: "Corepack", icon: "nodejs", link: "corepack"},
            {text: "UV", icon: "python", link: "uv"},
        ],
    },
    {
        text: "开发实践", prefix: "dev-practices/",
        collapsible: false,
        children: [
            {text: "Git 提交规范", link: "git-commit"},
            {text: "SSH 配置多账号", link: "git-ssh"},
            {text: "IDEA Issues", link: "idea-issues"},
            {text: "Lombok 配置", link: "lombok"},
            {text: "NPS 内网穿透", link: "nps"},
            {text: "Obsidian 标注", link: "obsidian-callouts"},
            {text: "Obsidian 笔记同步", link: "/md/cloudnative/linux/arm-ubuntu/apps/02-obsidian-livesync.html"},
        ],
    },
    {
        text: "Mac 技巧", prefix: "mac-tips/",
        collapsible: false,
        children: [
            {text: "Zsh 别名配置", link: "aliases"},
            {text: "Finder 快速操作", link: "finder"},
        ],
    },
    {
        text: "Windows 技巧", prefix: "windows-tips/",
        collapsible: false,
        children: [
            {text: "Windows 重装系统", link: "reinstall"},
        ],
    },
]);
