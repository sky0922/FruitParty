if (!settingsValid) throw Error('settings.js')
$('bar').max = cfg.通關分數
$('target').textContent = cfg.通關分數
initLanguages()
// 全部角色載入完成後才啟用選角與遊戲迴圈。
loadSprites().then(() => {
    menu();
    requestAnimationFrame(loop)
}).catch(error => {
    $('note').dataset.key='missing';
    $('note').textContent = t('missing');
    console.error(error)
})
let last = 0

// 每幀更新遊戲。時間戳記以毫秒計，單次最多推進 0.05 秒以免瞬移。
function loop(t) {
    let dt = Math.min(.05, (t - last) / 1000);
    last = t;
    if (state === 'play') {
        step(dt);
        draw()
    }
    requestAnimationFrame(loop)
}
