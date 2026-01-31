const { Jimp } = require('jimp');
const fs = require('fs');

async function processImage() {
    try {
        const imagePath = process.argv[2];
        const outputPath = process.argv[3];

        if (!imagePath || !outputPath) {
            console.error('Usage: node remove_bg_jimp.js <input> <output>');
            process.exit(1);
        }

        console.log(`Reading image from ${imagePath}...`);
        const image = await Jimp.read(imagePath);

        console.log('Sampling Top-Left pixel for background color...');
        const bgIdx = image.getPixelIndex(0, 0);
        const bgR = image.bitmap.data[bgIdx + 0];
        const bgG = image.bitmap.data[bgIdx + 1];
        const bgB = image.bitmap.data[bgIdx + 2];
        console.log(`Detected Background Color: RGB(${bgR}, ${bgG}, ${bgB})`);

        const tolerance = 40; // Allow slight variation

        image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
            const red = this.bitmap.data[idx + 0];
            const green = this.bitmap.data[idx + 1];
            const blue = this.bitmap.data[idx + 2];

            // Check formatted distance or simple range
            if (
                Math.abs(red - bgR) < tolerance &&
                Math.abs(green - bgG) < tolerance &&
                Math.abs(blue - bgB) < tolerance
            ) {
                this.bitmap.data[idx + 3] = 0; // Transparent
            }
        });

        // --- Custom Crop Logic: Keep Largest Vertical Segment ---
        // This removes text at the bottom which is usually separated by a gap.

        const height = image.bitmap.height;
        const width = image.bitmap.width;
        let visibleRows = []; // Array of true/false

        for (let y = 0; y < height; y++) {
            let hasPixel = false;
            for (let x = 0; x < width; x++) {
                const idx = image.getPixelIndex(x, y);
                if (image.bitmap.data[idx + 3] > 0) { // Is visible
                    hasPixel = true;
                    break;
                }
            }
            visibleRows[y] = hasPixel;
        }

        // Find segments
        let segments = [];
        let currentSegment = null;

        for (let y = 0; y < height; y++) {
            if (visibleRows[y]) {
                if (!currentSegment) {
                    currentSegment = { start: y, end: y, height: 1 };
                } else {
                    currentSegment.end = y;
                    currentSegment.height++;
                }
            } else {
                if (currentSegment) {
                    segments.push(currentSegment);
                    currentSegment = null;
                }
            }
        }
        if (currentSegment) segments.push(currentSegment);

        if (segments.length > 0) {
            // Find tallest segment (likely the character)
            segments.sort((a, b) => b.height - a.height);
            const mainSegment = segments[0];

            console.log(`Found ${segments.length} segments. Keeping tallest: Y=${mainSegment.start} to ${mainSegment.end} (Height: ${mainSegment.height})`);

            // Instead of crop, let's clear all OTHER pixels (make transparent)
            // This avoids potential issues with crop boundaries

            // Clear rows before start
            for (let y = 0; y < mainSegment.start; y++) {
                for (let x = 0; x < width; x++) {
                    const idx = image.getPixelIndex(x, y);
                    image.bitmap.data[idx + 3] = 0;
                }
            }

            // Clear rows after end
            for (let y = mainSegment.end + 1; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const idx = image.getPixelIndex(x, y);
                    image.bitmap.data[idx + 3] = 0;
                }
            }
        } else {
            console.log('No visible segments found?');
        }

        console.log('Autocropping final result...');
        image.autocrop();

        console.log(`Saving to ${outputPath}...`);
        return new Promise((resolve, reject) => {
            image.write(outputPath, (err) => {
                if (err) reject(err);
                else {
                    console.log('Done!');
                    resolve();
                }
            });
        });
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

processImage();
