const test = require('node:test');
const assert = require('node:assert/strict');
const { buildRasterCommand, buildReceiptCommands } = require('./escpos');

function bitmap(pixels) {
    return Buffer.from(pixels.flatMap(([r, g, b, a = 255]) => [b, g, r, a]));
}

test('converte pixels pretos em bits de impressão e preserva pixels brancos', () => {
    const data = bitmap([
        [0, 0, 0], [255, 255, 255], [0, 0, 0], [255, 255, 255],
        [255, 255, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255]
    ]);
    const command = buildRasterCommand(data, 8, 1);
    assert.deepEqual([...command.subarray(0, 8)], [0x1D, 0x76, 0x30, 0, 1, 0, 1, 0]);
    assert.equal(command[8], 0xA0);
});

test('alinha linhas com largura não múltipla de oito', () => {
    const command = buildRasterCommand(bitmap(Array.from({ length: 9 }, () => [0, 0, 0])), 9, 1);
    assert.equal(command[4], 2);
    assert.deepEqual([...command.subarray(8)], [0xFF, 0x80]);
});

test('monta inicialização, raster, avanço e corte na ordem correta', () => {
    const command = buildReceiptCommands(bitmap([[0, 0, 0]]), 1, 1);
    assert.deepEqual([...command.subarray(0, 2)], [0x1B, 0x40]);
    assert.deepEqual([...command.subarray(-5)], [0x1B, 0x64, 3, 0x1D, 0x56, 0x00].slice(-5));
});

test('rejeita dimensões e buffers inconsistentes', () => {
    assert.throws(() => buildRasterCommand(Buffer.alloc(4), 0, 1), /Dimensões inválidas/);
    assert.throws(() => buildRasterCommand(Buffer.alloc(3), 1, 1), /não corresponde/);
});
