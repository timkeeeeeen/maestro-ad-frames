"use strict";
const layouts = [
    {
        "name": "Landscape",
        "w": 1200,
        "h": 628,
        "bg": "#102f26",
        "brand": {
            "size": 34.0,
            "fill": "#ddfe70",
            "words": "Maestro",
            "x": 64.0,
            "y": 59.08
        },
        "headline": {
            "size": 92.0,
            "fill": "#ffffff",
            "words": "Which ads\nbooked sales\nmeetings?",
            "x": 64.0,
            "y": 159.72000000000003
        },
        "cta": {
            "size": 28.0,
            "fill": "#ddfe70",
            "words": "See the campaign report",
            "x": 64.0,
            "y": 539.36
        },
        "art": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"628\" viewBox=\"0 0 1200 628\"><g id=\"Journey\" transform=\"translate(760 94) scale(.9)\"><path d=\"M20 34 H86 C 216 34 183 112 307 112 H398\" stroke=\"#4b7860\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"34\" rx=\"11\" ry=\"11\" fill=\"#102f26\" stroke=\"#4b7860\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"112\" rx=\"9\" ry=\"9\" fill=\"#4b7860\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 103 H86 C 216 103 183 155 307 155 H398\" stroke=\"#4b7860\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"103\" rx=\"11\" ry=\"11\" fill=\"#102f26\" stroke=\"#4b7860\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"155\" rx=\"9\" ry=\"9\" fill=\"#4b7860\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 172 H86 C 216 172 183 198 307 198 H398\" stroke=\"#4b7860\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"172\" rx=\"11\" ry=\"11\" fill=\"#102f26\" stroke=\"#4b7860\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"198\" rx=\"9\" ry=\"9\" fill=\"#4b7860\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 241 H86 C 216 241 183 241 307 241 H398\" stroke=\"#ddfe70\" stroke-width=\"9\" fill=\"none\" /><ellipse cx=\"20\" cy=\"241\" rx=\"11\" ry=\"11\" fill=\"#ddfe70\" stroke=\"#ddfe70\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"241\" rx=\"9\" ry=\"9\" fill=\"#ddfe70\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 310 H86 C 216 310 183 284 307 284 H398\" stroke=\"#4b7860\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"310\" rx=\"11\" ry=\"11\" fill=\"#102f26\" stroke=\"#4b7860\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"284\" rx=\"9\" ry=\"9\" fill=\"#4b7860\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 379 H86 C 216 379 183 327 307 327 H398\" stroke=\"#4b7860\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"379\" rx=\"11\" ry=\"11\" fill=\"#102f26\" stroke=\"#4b7860\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"327\" rx=\"9\" ry=\"9\" fill=\"#4b7860\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 448 H86 C 216 448 183 370 307 370 H398\" stroke=\"#4b7860\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"448\" rx=\"11\" ry=\"11\" fill=\"#102f26\" stroke=\"#4b7860\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"370\" rx=\"9\" ry=\"9\" fill=\"#4b7860\" stroke=\"none\" stroke-width=\"0\" /><ellipse cx=\"398\" cy=\"241\" rx=\"25\" ry=\"25\" fill=\"none\" stroke=\"#ddfe70\" stroke-width=\"3\" /><ellipse cx=\"149\" cy=\"241\" rx=\"16\" ry=\"16\" fill=\"#ddfe70\" stroke=\"none\" stroke-width=\"0\" /></g></svg>"
    },
    {
        "name": "Square",
        "w": 1200,
        "h": 1200,
        "bg": "#0e2359",
        "brand": {
            "size": 34.0,
            "fill": "#90cfff",
            "words": "Maestro",
            "x": 64.0,
            "y": 59.08
        },
        "headline": {
            "size": 115.0,
            "fill": "#ffffff",
            "words": "Which ads booked\nsales meetings?",
            "x": 64.0,
            "y": 245.95
        },
        "cta": {
            "size": 28.0,
            "fill": "#90cfff",
            "words": "See the campaign report",
            "x": 64.0,
            "y": 1111.36
        },
        "art": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"1200\" viewBox=\"0 0 1200 1200\"><g id=\"Journey\" transform=\"translate(159 636) scale(2.1 .85)\"><path d=\"M20 34 H86 C 216 34 183 112 307 112 H398\" stroke=\"#355a9f\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"34\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#0e2359\" stroke=\"#355a9f\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"112\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#355a9f\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 103 H86 C 216 103 183 155 307 155 H398\" stroke=\"#355a9f\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"103\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#0e2359\" stroke=\"#355a9f\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"155\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#355a9f\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 172 H86 C 216 172 183 198 307 198 H398\" stroke=\"#355a9f\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"172\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#0e2359\" stroke=\"#355a9f\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"198\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#355a9f\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 241 H86 C 216 241 183 241 307 241 H398\" stroke=\"#90cfff\" stroke-width=\"9\" fill=\"none\" /><ellipse cx=\"20\" cy=\"241\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#90cfff\" stroke=\"#90cfff\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"241\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#90cfff\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 310 H86 C 216 310 183 284 307 284 H398\" stroke=\"#355a9f\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"310\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#0e2359\" stroke=\"#355a9f\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"284\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#355a9f\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 379 H86 C 216 379 183 327 307 327 H398\" stroke=\"#355a9f\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"379\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#0e2359\" stroke=\"#355a9f\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"327\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#355a9f\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 448 H86 C 216 448 183 370 307 370 H398\" stroke=\"#355a9f\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"448\" rx=\"4.452380952380952\" ry=\"11\" fill=\"#0e2359\" stroke=\"#355a9f\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"370\" rx=\"3.6428571428571423\" ry=\"9\" fill=\"#355a9f\" stroke=\"none\" stroke-width=\"0\" /><ellipse cx=\"398\" cy=\"241\" rx=\"10.119047619047619\" ry=\"25\" fill=\"none\" stroke=\"#90cfff\" stroke-width=\"3\" /><ellipse cx=\"149\" cy=\"241\" rx=\"6.476190476190475\" ry=\"16\" fill=\"#90cfff\" stroke=\"none\" stroke-width=\"0\" /></g></svg>"
    },
    {
        "name": "Portrait",
        "w": 720,
        "h": 900,
        "bg": "#462133",
        "brand": {
            "size": 28.0,
            "fill": "#ff987d",
            "words": "Maestro",
            "x": 44.0,
            "y": 43.36
        },
        "headline": {
            "size": 76.0,
            "fill": "#ffffff",
            "words": "Which ads\nbooked sales\nmeetings?",
            "x": 44.0,
            "y": 137.16000000000003
        },
        "cta": {
            "size": 23.0,
            "fill": "#ff987d",
            "words": "See the campaign report",
            "x": 44.0,
            "y": 835.76
        },
        "art": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"720\" height=\"900\" viewBox=\"0 0 720 900\"><g id=\"Journey\" transform=\"translate(116 442) scale(1.15 .68)\"><path d=\"M20 34 H86 C 216 34 183 112 307 112 H398\" stroke=\"#a74e58\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"34\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#462133\" stroke=\"#a74e58\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"112\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#a74e58\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 103 H86 C 216 103 183 155 307 155 H398\" stroke=\"#a74e58\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"103\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#462133\" stroke=\"#a74e58\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"155\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#a74e58\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 172 H86 C 216 172 183 198 307 198 H398\" stroke=\"#a74e58\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"172\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#462133\" stroke=\"#a74e58\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"198\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#a74e58\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 241 H86 C 216 241 183 241 307 241 H398\" stroke=\"#ff987d\" stroke-width=\"9\" fill=\"none\" /><ellipse cx=\"20\" cy=\"241\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#ff987d\" stroke=\"#ff987d\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"241\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#ff987d\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 310 H86 C 216 310 183 284 307 284 H398\" stroke=\"#a74e58\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"310\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#462133\" stroke=\"#a74e58\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"284\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#a74e58\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 379 H86 C 216 379 183 327 307 327 H398\" stroke=\"#a74e58\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"379\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#462133\" stroke=\"#a74e58\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"327\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#a74e58\" stroke=\"none\" stroke-width=\"0\" /><path d=\"M20 448 H86 C 216 448 183 370 307 370 H398\" stroke=\"#a74e58\" stroke-width=\"4\" fill=\"none\" /><ellipse cx=\"20\" cy=\"448\" rx=\"6.504347826086958\" ry=\"11\" fill=\"#462133\" stroke=\"#a74e58\" stroke-width=\"3\" /><ellipse cx=\"398\" cy=\"370\" rx=\"5.321739130434784\" ry=\"9\" fill=\"#a74e58\" stroke=\"none\" stroke-width=\"0\" /><ellipse cx=\"398\" cy=\"241\" rx=\"14.782608695652177\" ry=\"25\" fill=\"none\" stroke=\"#ff987d\" stroke-width=\"3\" /><ellipse cx=\"149\" cy=\"241\" rx=\"9.460869565217394\" ry=\"16\" fill=\"#ff987d\" stroke=\"none\" stroke-width=\"0\" /></g></svg>"
    }
];
const font = { family: 'Inter', style: 'Bold' };
const mark = 'maestroLinkedInAdKit';
function paint(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    return [{ type: 'SOLID', color: { r, g, b } }];
}
function attach(parent, child) {
    try {
        parent.appendChild(child);
    }
    catch (error) {
        if (!child.removed)
            child.remove();
        throw error;
    }
}
function addText(parent, name, layer, maxWidth, url) {
    const t = figma.createText();
    attach(parent, t);
    t.name = name;
    t.fontName = font;
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
    t.fontSize = layer.size;
    t.lineHeight = { value: 104, unit: 'PERCENT' };
    t.characters = layer.words;
    if (t.width > maxWidth)
        t.fontSize = Math.floor(layer.size * maxWidth / t.width);
    if (url) {
        t.hyperlink = { type: 'URL', value: url };
        t.textDecoration = 'UNDERLINE';
    }
    t.fills = paint(layer.fill);
    t.x = layer.x;
    t.y = layer.y;
    return t;
}
async function makeAds() {
    const page = figma.currentPage;
    const pageId = page.id;
    const hasKit = () => page.children.some(n => n.getPluginData(mark) === '1');
    if (hasKit()) {
        figma.closePlugin('This page already has the Maestro ad kit. Use a new page for another set.');
        return;
    }
    await figma.loadFontAsync(font);
    if (figma.currentPage.id !== pageId) {
        figma.closePlugin('Page changed during import. Return to the intended page and try again.');
        return;
    }
    if (hasKit()) {
        figma.closePlugin('This page already has the Maestro ad kit. Use a new page for another set.');
        return;
    }
    const previousSelection = page.selection;
    const frames = [];
    const last = page.children.reduce((x, n) => Math.max(x, n.x + n.width + 120), 0);
    let x = last;
    try {
        for (const ad of layouts) {
            const frame = figma.createFrame();
            frames.push(frame);
            frame.setPluginData(mark, '1');
            frame.name = ad.name + ' ' + ad.w + ' × ' + ad.h;
            frame.resize(ad.w, ad.h);
            frame.x = x;
            frame.y = 0;
            frame.fills = paint(ad.bg);
            frame.exportSettings = [{ format: 'PNG', constraint: { type: 'SCALE', value: 1 } }];
            const art = figma.createNodeFromSvg(ad.art);
            attach(frame, art);
            art.x = 0;
            art.y = 0;
            art.name = 'Journey artwork';
            addText(frame, 'Brand', ad.brand, ad.w - 2 * ad.brand.x);
            addText(frame, 'Headline', ad.headline, ad.name === 'Landscape' ? 660 : ad.w - 2 * ad.headline.x);
            addText(frame, 'Call to action', Object.assign(Object.assign({}, ad.cta), { words: ad.cta.words + '  →' }), ad.w - 2 * ad.cta.x);
            x += ad.w + 96;
        }
        const guide = figma.createFrame();
        frames.push(guide);
        guide.setPluginData(mark, '1');
        guide.resize(1200, 300);
        guide.name = 'Start here';
        guide.x = last;
        guide.y = 724;
        guide.fills = paint('#ffffff');
        const lines = [
            ['LinkedIn single-image ads', 36, 38, ''],
            ['1. Edit the brand, headline, and call to action. Check the line breaks.', 24, 105, ''],
            ['2. Export the ad frame as a PNG at 1×.', 24, 148, ''],
            ['3. Preview the image with your feed copy in Maestro’s LinkedIn ad mockup.', 24, 191, 'https://maestrogtm.com/linkedin-ad-mockup/'],
            ['You can also edit the examples in your browser.', 21, 246, 'https://timkeeeeeen.github.io/maestro-ad-copy-check/']
        ];
        for (const [words, size, y, url] of lines)
            addText(guide, words, { words, size, x: 42, y, fill: url ? '#1459af' : '#102f26' }, 1116, url);
        page.selection = frames.slice(0, 3);
        figma.viewport.scrollAndZoomIntoView(frames);
        figma.closePlugin('Created three ads. Check text spacing before export.');
    }
    catch (error) {
        for (const frame of frames)
            if (!frame.removed)
                frame.remove();
        if (figma.currentPage.id === pageId)
            page.selection = previousSelection.filter(n => !n.removed);
        throw error;
    }
}
makeAds().catch(e => figma.closePlugin('Import failed. ' + String(e)));
