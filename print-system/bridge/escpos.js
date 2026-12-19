const ESC = 0x1B;
const GS = 0x1D;

function buildRasterCommand(bitmap, width, height, options = {}) {
    if (!Buffer.isBuffer(bitmap)) throw new TypeError('O bitmap precisa ser um Buffer.');
    if (!Number.isInteger(width) || width < 1 || !Number.isInteger(height) || height < 1 || height > 65535) {
        throw new RangeError('Dimensões inválidas para a imagem ESC/POS.');
    }
    if (bitmap.length !== width * height * 4) {
        throw new RangeError('O tamanho do bitmap não corresponde às dimensões informadas.');
    }

    const bytesPerRow = Math.ceil(width / 8);
    const raster = Buffer.alloc(bytesPerRow * height);
    const threshold = Number.isFinite(options.threshold) ? options.threshold : 170;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const offset = (y * width + x) * 4;
            const blue = bitmap[offset];
            const green = bitmap[offset + 1];
            const red = bitmap[offset + 2];
            const alpha = bitmap[offset + 3];
            const luminance = (red * 299 + green * 587 + blue * 114) / 1000;
            if (alpha > 16 && luminance < threshold) {
                raster[y * bytesPerRow + (x >> 3)] |= 0x80 >> (x & 7);
            }
        }
    }

    const header = Buffer.from([
        GS, 0x76, 0x30, 0,
        bytesPerRow & 0xFF, (bytesPerRow >> 8) & 0xFF,
        height & 0xFF, (height >> 8) & 0xFF
    ]);
    return Buffer.concat([header, raster]);
}

function buildReceiptCommands(bitmap, width, height, options = {}) {
    const initialize = Buffer.from([ESC, 0x40]);
    const image = buildRasterCommand(bitmap, width, height, options);
    const feed = Buffer.from([ESC, 0x64, options.feedLines ?? 3]);
    const cut = Buffer.from([GS, 0x56, 0x00]);
    return Buffer.concat([initialize, image, feed, cut]);
}

module.exports = { buildRasterCommand, buildReceiptCommands };
