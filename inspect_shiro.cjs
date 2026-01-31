const { Jimp } = require('jimp');

async function inspect() {
    const path = '/Users/tasuzuki/.gemini/antigravity/brain/beca7fa1-d109-45cd-bb45-424ae794727e/shiro_v2_1769861716374.png';
    const image = await Jimp.read(path);
    const idx = image.getPixelIndex(0, 0); // Top-left corner
    const r = image.bitmap.data[idx + 0];
    const g = image.bitmap.data[idx + 1];
    const b = image.bitmap.data[idx + 2];
    console.log(`Top-Left Pixel RGB: ${r}, ${g}, ${b}`);

    // Check various spots
    const idx2 = image.getPixelIndex(10, 10);
    console.log(`10,10 Pixel RGB: ${image.bitmap.data[idx2]}, ${image.bitmap.data[idx2 + 1]}, ${image.bitmap.data[idx2 + 2]}`);
}

inspect();
