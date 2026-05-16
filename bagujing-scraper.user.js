// ==UserScript==
// @name         八股精题目抓取
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  抓取八股精网站的题目数据并下载为TXT
// @match        https://www.bagujing.com/companies/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // 页面右下角添加抓取按钮
    const btn = document.createElement('button');
    btn.textContent = '抓取并下载';
    btn.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:99999;padding:10px 20px;background:#1677ff;color:#fff;border:none;border-radius:6px;font-size:16px;cursor:pointer;';
    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
        const items = document.querySelectorAll('div.flex.flex-col.gap-2');
        if (items.length === 0) {
            alert('未找到题目数据，请检查页面是否加载完成');
            return;
        }

        let lines = [];
        items.forEach((item, index) => {
            // 提取题目文本（去掉序号）
            const titleSpan = item.querySelector(':scope > span');
            let text = titleSpan ? titleSpan.textContent.trim() : '';
            // 去掉开头的序号，如 "1."
            text = text.replace(/^\d+\.\s*/, '');

            // 提取年份和次数
            const pills = item.querySelectorAll('span.pill');
            const year = pills[0] ? pills[0].textContent.trim() : '';
            const count = pills[1] ? pills[1].textContent.trim() : '';

            lines.push(`${index + 1}. ${text}`);
            lines.push(`   ${year} | ${count}`);
            lines.push('');
        });

        // 生成文件名（从URL提取公司名）
        const company = decodeURIComponent(location.pathname.split('/').pop() || '题目');
        const filename = `${company}_八股题_${new Date().toISOString().slice(0, 10)}.txt`;

        // 下载
        const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
    });
})();
