$(document).ready(function () {
    const skipTags = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SELECT', 'IFRAME']);

    function shouldSkipElement(el) {
        if (!el) return true;
        if (skipTags.has(el.tagName)) return true;
        if (el.matches('i, svg, .ic, [class*="fa-"], [data-astro-source-file]')) return true;
        if (el.closest('i, svg, .ic, [class*="fa-"], [data-astro-source-file]')) return true;
        return false;
    }

    function typografText(text) {
        let res = text;
        res = res.replaceAll('  ', ' ');
        res = res.replace(/(?!\s)--(?=\s)/g, '—');
        res = res.replace(/(?<![\s\d])-(?![\d\s])/g, '–');
        res = res.replace(/-(?=\d)/g, '−');
        res = res.replace(/(^|[\s;>(\[-])["']/g, '$1«');
        res = res.replace(/["'](?=[\s-.!,:;?)\]\n\r<]|$)/g, '»');
        res = res.replace(/(?<=(^|\s)[\p{L}]{1,3}|\d|%) /gu, '\u00A0');
        res = res.replaceAll('\u00A0 ', '\u00A0');
        return res;
    }

    $('p, span, h1, h2, h3, h4, h5, small, strong').each(function () {
        if (shouldSkipElement(this)) return;

        const walker = document.createTreeWalker(this, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (!node.nodeValue || !node.nodeValue.trim()) {
                    return NodeFilter.FILTER_REJECT;
                }
                if (shouldSkipElement(node.parentElement)) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            },
        });

        const textNodes = [];
        let current;
        while ((current = walker.nextNode())) {
            textNodes.push(current);
        }

        textNodes.forEach((node) => {
            const updated = typografText(node.nodeValue);
            if (updated !== node.nodeValue) {
                node.nodeValue = updated;
            }
        });
    });
});