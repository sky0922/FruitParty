// 語言偏好與遊戲進度分開儲存。翻譯內容請改根目錄的 languages.js。
const fallback = languages['zh-Hant']
let locale = 'zh-Hant'
let coinIcon

// 例如 t('goal', {goal: 100}) 會把句子中的 {goal} 換成 100。
function t(key, values = {}) {
    const text = languages[locale][key] ?? fallback[key]
    if (typeof text !== 'string') return text
    return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match)
}

// 更新介面文字、無障礙標籤與金幣圖示的替代文字。
function applyLanguage() {
    document.documentElement.lang = locale
    document.title = t('title') + t('accent')
    const accent = document.createElement('span')
    accent.textContent = t('accent')
    document.querySelector('h1').replaceChildren(t('title'), accent)
    $('language').value = locale
    $('language').setAttribute('aria-label', t('language'))
    $('pad').setAttribute('aria-label', t('joystick'))
    $('restartSave').textContent = t('reset')
    $('back').textContent = t('home')
    $('pause').textContent = t('pause')
    $('safe').textContent = t('safe')
    $('equal').textContent = t('equal')
    $('danger').textContent = t('danger', {damage: cfg.碰撞扣分})
    $('instructions').textContent = t('controls')
    const coin = document.querySelector('.pill .gold')
    coin.alt = t('coins')
    coinIcon = coin.outerHTML
    if ($('note').textContent) $('note').textContent = t($('note').dataset.key || 'saveError')
}

// 從翻譯表產生選單，恢復上次的選擇並監聽切換。
function initLanguages() {
    const select = $('language')
    for (const [code, translation] of Object.entries(languages)) {
        const option = new Option(translation.label, code)
        option.lang = code
        select.add(option)
    }
    try {
        const saved = localStorage.getItem('fruitLanguage')
        if (Object.hasOwn(languages, saved)) locale = saved
    } catch { /* 禁用儲存時仍可切換語言 */ }
    applyLanguage()
    select.onchange = () => {
        locale = select.value
        applyLanguage()
        try { localStorage.setItem('fruitLanguage', locale) } catch { warn() }
        if (sprites.length === sizes.length * 9) menu()
    }
}
