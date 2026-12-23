// 各星級的九宮格。每個角色依序記錄左、上、寬、高，單位為像素。
const frames = [
    [
        [50, 43, 343, 355],
        [443, 77, 354, 319],
        [868, 42, 331, 358],
        [59, 443, 325, 357],
        [465, 443, 313, 358],
        [865, 443, 335, 366],
        [43, 875, 357, 349],
        [452, 828, 340, 401],
        [849, 870, 364, 353]
    ],
    [
        [118, 114, 219, 248],
        [511, 135, 231, 229],
        [905, 119, 225, 248],
        [125, 495, 211, 256],
        [520, 499, 203, 253],
        [899, 498, 223, 257],
        [108, 910, 241, 239],
        [499, 876, 247, 280],
        [868, 895, 287, 250]
    ],
    [
        [68, 47, 315, 332],
        [454, 47, 342, 332],
        [884, 61, 317, 326],
        [48, 443, 346, 333],
        [445, 420, 347, 361],
        [869, 436, 322, 343],
        [61, 863, 339, 329],
        [437, 831, 348, 361],
        [815, 845, 408, 346]
    ]
]
const sprites = []
// 載入三張透明圖片，依座標取出 27 個角色並置中，供遊戲重複使用。
async function loadSprites() {
    for (const [tier, rects] of frames.entries()) {
        const sheet = new Image()
        sheet.src = 'images/fruit-' + (tier + 1) + 'star.png'
        await sheet.decode()
        for (const [x, y, width, height] of rects) {
            const sprite = document.createElement('canvas')
            const size = Math.max(width, height) + 2
            sprite.width = sprite.height = size
            sprite.getContext('2d').drawImage(sheet, x, y, width, height, (size - width) / 2, (size - height) / 2, width, height)
            sprites.push(sprite)
        }
    }
}

// 在選角或升級預覽區繪製指定角色與星級。
function portrait(el, i, l) {
    let c = el.getContext('2d');
    c.clearRect(0, 0, 320, 320);
    c.drawImage(sprites[i + 9 * l], 12, 12, 296, 296)
}
