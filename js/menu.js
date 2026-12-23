// 只有玩家確認後才清除進度，語言偏好保留。
$('restartSave').onclick = () => {
    if (!confirm(t('confirmReset'))) return
    data = freshSave()
    save()
    shop = false
    menu()
}

let warningTimer

// 短暫顯示差額，沿用原說明區以免影響版面。
function showShortfall(amount) {
    clearTimeout(warningTimer)
    const description = $('desc')
    description.classList.add('warning')
    description.textContent = t('insufficient', { amount })
    warningTimer = setTimeout(() => {
        description.classList.remove('warning')
        description.textContent = t('needed', { amount })
    }, 2200)
}

// 更新商店與選角畫面，切換角色或語言時清除前一個提示。
function menu() {
    clearTimeout(warningTimer)
    $('desc').classList.remove('warning')
    $('restartSave').hidden = !shop
    $('money').textContent = data.coins;
    $('toggle').textContent = shop ? t('back') : t('shop');
    $('title').textContent = shop ? t('upgradeTitle') : t('pickTitle')
    $('grid').replaceChildren()
    let p = data.pick,
        l = data.levels[p],
        cost = l ? cfg.三星費用 : cfg.二星費用,
        preview = shop && l < 2 ? l + 1 : l
    t('outfits')[0].forEach((n, i) => {
        let b = document.createElement('button');
        b.className = 'card' + (i === p ? ' selected' : '');
        b.innerHTML = '<canvas width="320" height="320"></canvas><span>' + n + ' <span class="stars">' + '★'.repeat(data.levels[i] + 1) + '</span></span>';
        portrait(b.firstChild, i, data.levels[i]);
        b.onclick = () => {
            data.pick = i;
            save();
            menu()
        };
        $('grid').append(b)
    })
    portrait($('hero'), p, preview);
    $('level').textContent = (preview !== l ? t('preview') : '') + '★'.repeat(preview + 1);
    $('name').textContent = t('outfits')[preview][p]
    $('desc').textContent = shop ? (l === 2 ? t('complete') : data.coins < cost ? t('needed', {
        amount: cost - data.coins
    }) : t('cosmetic')) : t('goal', {
        goal: cfg.通關分數
    })
    $('go').disabled = shop && l === 2
    $('go').classList.toggle('shortfall', shop && l < 2 && data.coins < cost)
    $('go').innerHTML = shop ? (l === 2 ? t('maxLevel') : '' + coinIcon + ' ' + cost + t('upgrade')) : t('play')
}
$('toggle').onclick = () => {
    shop = !shop;
    menu()
}
// 選角頁開始遊戲，商店頁則檢查價格並升級。
$('go').onclick = () => {
    if (!shop) return start();
    let l = data.levels[data.pick],
        cost = l ? cfg.三星費用 : cfg.二星費用;
    if (l >= 2) return
    if (data.coins < cost) return showShortfall(cost - data.coins)

    // 留在目前角色的商店，顯示下一星預覽或已擁有的三星造型。
    data.coins -= cost
    data.levels[data.pick]++
    save()
    menu()
}
