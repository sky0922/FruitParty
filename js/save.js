// 建立全新進度，預設選擇蘋果、所有角色一星、金幣歸零。
function freshSave() {
    return {
        coins: 0,
        levels: Array(9).fill(0),
        pick: 0
    }
}
let data = freshSave(),
    shop = false

// 通知玩家目前的進度只能暫時保留。
function warn() {
    $('note').textContent = t('saveError')
}
try {
    Object.assign(data, JSON.parse(localStorage.getItem('fruitChain1')))
} catch {
    warn()
}

// 將金幣、造型與選角寫入原本的存檔位置，保留舊版相容性。
function save() {
    try {
        localStorage.setItem('fruitChain1', JSON.stringify(data))
    } catch {
        warn()
    }
}
