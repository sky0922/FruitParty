const pad = $('pad'),
    // 限制數值，避免角色超出場地。
    clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
    // 計算兩個物件的直線距離，用於碰撞判定。
    dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

// 清除鍵盤與搖桿輸入，讓搖桿回到中央。
function reset() {
    keys.clear();
    pointer = null;
    jx = jy = 0;
    $('stick').style.transform = 'none'
}

// 把滑鼠或手指相對於圓心的位置換算成移動方向和速度比例。
function drag(e) {
    if (pointer !== e.pointerId) return;
    let r = pad.getBoundingClientRect(),
        x = e.clientX - r.left - r.width / 2,
        y = e.clientY - r.top - r.height / 2,
        d = Math.max(34, Math.hypot(x, y));
    jx = x / d;
    jy = y / d;
    $('stick').style.transform = 'translate(' + jx * 34 + 'px,' + jy * 34 + 'px)'
}
pad.onpointerdown = e => {
    if (pointer === null && e.button === 0) {
        pointer = e.pointerId;
        pad.setPointerCapture(pointer);
        drag(e)
    }
}
pad.onpointermove = drag;
pad.onlostpointercapture = pad.onpointerup = pad.onpointercancel = e => {
    if (pointer === e.pointerId) reset()
}
onkeydown = e => {
    if (state === 'play' && e.key.startsWith('Arrow')) {
        e.preventDefault();
        keys.add(e.key)
    }
    if (e.key === 'Escape' && state === 'play') {
        e.preventDefault();
        pause()
    }
}
onkeyup = e => keys.delete(e.key)
