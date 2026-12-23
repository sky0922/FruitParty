// 用元素 ID 取得介面元件。
const $ = id => document.getElementById(id)
let settingsValid = false
const cfg = window.遊戲設定

// 顯示設定檔錯誤，停止初始化以免用錯誤數值開始遊戲。
function invalid(reason) {
    document.getElementById('note').textContent = '請檢查 settings.js：' + reason + '。存檔後請重新整理。'
    throw Error(reason)
}
if (!cfg) invalid('找不到設定或格式有誤，請確認檔案和 index.html 在同一資料夾')
for (const key of '初始分數 通關分數 水果數量 小水果最高分 高分水果最大分差 移動速度 水果最低速度 水果最高速度 碰撞扣分 開場無敵秒數 受傷無敵秒數 救援出現分數 救援加分 通關金幣 失敗金幣 二星費用'.split(' ')) {
    const seconds = key.endsWith('秒數')
    const min = seconds || /金幣|費用/.test(key) ? 0 : 1
    if (!(seconds ? Number.isFinite(cfg[key]) : Number.isSafeInteger(cfg[key])) || cfg[key] < min) invalid(key + ' 請填至少 ' + min + ' 的' + (seconds ? '數字' : '整數'))
}
if (cfg.初始分數 >= cfg.通關分數) invalid('通關分數必須高於初始分數')
if (cfg.水果最低速度 > cfg.水果最高速度) invalid('水果最低速度不能超過最高速度')
if (cfg.水果數量 > 100) invalid('水果數量最多 100 顆')

const sizes = cfg.隊長尺寸
if (!Array.isArray(sizes) || sizes.length !== 5 ||
    sizes.some(size => !Number.isInteger(size) || size < 32 || size > 160)) {
    invalid('隊長尺寸請填五個 32 到 160 之間的整數')
}
// 存檔中一星的索引是 0，五星的索引是 4。
const maxTier = sizes.length - 1
settingsValid = true

