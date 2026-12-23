// 依目前隊長的星級取得圖片邊長，供移動邊界和繪圖共用。
function leaderSize() {
    return cfg.隊長尺寸[data.levels[data.pick]]
}

let state = 'home',
    player, points, fruits, tail, path, shield, star, time, fx, keys = new Set(),
    jx = 0,
    jy = 0,
    pointer = null

// 挑選遠離玩家和其他水果的位置，依場上可吃的水果比例決定新分數。
function spawn() {
    let f, best = -1
    for (let k = 0; k < 70; k++) {
        let pos = {
                x: 32 + Math.random() * 836,
                y: 56 + Math.random() * 414
            },
            d = Math.min(dist(pos, player) - 85, ...fruits.map(o => dist(pos, o)));
        if (d > best) {
            best = d;
            f = pos
        }
        if (d > 90) break
    }
    let a = Math.random() * 6.28,
        s = cfg.水果最低速度 + Math.random() * (cfg.水果最高速度 - cfg.水果最低速度),
        good = fruits.filter(o => o.n < points).length < Math.round(cfg.水果數量 * 0.6)
    Object.assign(f, {
        vx: s * Math.cos(a),
        vy: s * Math.sin(a),
        i: Math.floor(Math.random() * 9),
        n: good ? 1 + Math.floor(Math.random() * Math.max(1, Math.min(points - 1, cfg.小水果最高分))) : points + 1 + Math.floor(Math.random() * cfg.高分水果最大分差)
    })
    fruits.push(f)
}

// 依 settings.js 初始化新的一局，保留玩家的金幣與造型。
function start() {
    $('home').hidden = true;
    $('game').hidden = false;
    state = 'play';
    reset();
    player = {
        x: 450,
        y: 250
    };
    points = cfg.初始分數;
    tail = [];
    path = [{
        ...player
    }];
    fruits = [];
    fx = [];
    shield = cfg.開場無敵秒數;
    time = 0;
    star = null
    while (fruits.length < cfg.水果數量) spawn()
    draw()
}

// 暫停或結束遊戲並顯示對話框。只有結束時才發放金幣。
function stop(mode) {
    state = mode;
    reset();
    let win = points >= cfg.通關分數,
        paused = mode === 'pause',
        gold = win ? cfg.通關金幣 : cfg.失敗金幣
    if (!paused) {
        data.coins += gold;
        save()
    }
    $('result').textContent = paused ? t('paused') : win ? t('win') : t('lose')
    $('stats').innerHTML = t('stats', {
        score: Math.max(0, points),
        count: tail.length
    }) + (paused ? '' : '　' + coinIcon + ' +' + gold)
    $('again').textContent = paused ? t('resume') : t('again');
    $('modal').showModal()
}

// 只在遊戲進行中暫停，避免重複開啟對話框。
function pause() {
    if (state === 'play') stop('pause')
}
$('pause').onclick = pause;
window.addEventListener('blur', pause);
document.onvisibilitychange = () => {
    if (document.hidden) pause()
}
$('modal').oncancel = e => e.preventDefault()
$('again').onclick = () => {
    $('modal').close();
    if (state === 'pause') state = 'play';
    else start()
}
$('back').onclick = () => {
    $('modal').close();
    state = 'home';
    $('home').hidden = false;
    $('game').hidden = true;
    menu()
}

// 加減玩家分數，同時在碰撞位置顯示短暫的分數變化。
function add(n) {
    points += n;
    fx.push({
        x: player.x,
        y: player.y,
        t: .85,
        n
    })
}

// 依兩幀之間經過的秒數 dt 更新移動、碰撞、救援與勝負。
function step(dt) {
    time += dt;
    shield -= dt;
    fx = fx.filter(f => (f.t -= dt) > 0)
    let x = jx + keys.has('ArrowRight') - keys.has('ArrowLeft'),
        y = jy + keys.has('ArrowDown') - keys.has('ArrowUp'),
        d = Math.max(1, Math.hypot(x, y))
    // 保留外圈和頭頂分數的空間，吃水果的判定距離仍固定。
    const margin = leaderSize() / 2 + 5
    player.x = clamp(player.x + x * cfg.移動速度 * dt / d, margin, 900 - margin);
    player.y = clamp(player.y + y * cfg.移動速度 * dt / d, margin + 27, 500 - margin)
    if (dist(player, path[0]) >= 1) {
        path.unshift({
            ...player
        });
        if (path.length > 3000) path.pop()
    }
    if (star && dist(player, star) < 45) {
        add(cfg.救援加分);
        star = null;
        if (points >= cfg.通關分數) {
            stop("over");
            return
        }
    }
    // 碰撞後會移除並補充水果，走訪快照以免同幀重複處理。
    for (let f of [...fruits]) {
        f.x += f.vx * dt;
        f.y += f.vy * dt
        if (f.x < 27 || f.x > 873) f.vx *= -1
        if (f.y < 51 || f.y > 473) f.vy *= -1
        f.x = clamp(f.x, 27, 873);
        f.y = clamp(f.y, 51, 473)
        let gap = dist(f, player)
        if (gap > 46) continue
        if (f.n < points) {
            add(f.n);
            tail.push(f.i);
            fruits.splice(fruits.indexOf(f), 1);
            spawn()
            if (points >= cfg.通關分數) {
                stop('over');
                return
            }
        } else {
            if (f.n > points && shield <= 0) {
                add(-cfg.碰撞扣分);
                shield = cfg.受傷無敵秒數;
                if (points <= 0) {
                    stop('over');
                    return
                }
            }
            let a = Math.atan2(f.y - player.y, f.x - player.x);
            f.vx = 65 * Math.cos(a);
            f.vy = 65 * Math.sin(a)
            if (f.x < 55 || f.x > 845) f.vx = f.x < 55 ? 65 : -65
            if (f.y < 80 || f.y > 445) f.vy = f.y < 80 ? 65 : -65
            f.x = clamp(f.x + f.vx * .27, 27, 873);
            f.y = clamp(f.y + f.vy * .27, 51, 473)
        }
    }
    if (points <= cfg.救援出現分數 && !star) star = {
        x: player.x > 450 ? player.x - 120 : player.x + 120,
        y: player.y
    }
    if (points > cfg.救援出現分數) star = null
    if (points > 1 && fruits.filter(f => f.n < points).length < Math.min(4, Math.round(cfg.水果數量 * 0.6))) {
        let f = fruits.find(f => f.n >= points && dist(f, player) > 130);
        if (f) f.n = 1
    }
}
