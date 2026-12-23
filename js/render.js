const ctx = $('field').getContext('2d');
ctx.scale(2, 2)
const c = ctx

// 以指定座標為圓心，畫出指定半徑與顏色的圓。
function circle(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill()
}

// 在場上繪製水果。角色編號與星級索引都從 0 開始。
function fruit(i, x, y, size, l = 0) {
    c.drawImage(sprites[i + 9 * l], x - size / 2, y - size / 2, size, size)
}

// 在水果上方畫出有色底框及分數。
function label(x, y, s, color) {
    c.fillStyle = color;
    c.strokeStyle = 'white';
    c.lineWidth = 2;
    c.beginPath();
    c.roundRect(x - 25, y - 12, 50, 24, 12);
    c.fill();
    c.stroke();
    c.fillStyle = 'white';
    c.font = 'bold 17px Arial';
    c.fillText(s, x, y + 1)
}

// 依序繪製背景、隊伍、水果、玩家與特效，同步更新進度條。
function draw() {
    $('score').textContent = '⭐ ' + t('score', {
        score: Math.max(points, 0)
    });
    $('bar').value = points
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#dcf6ac';
    c.fillRect(0, 0, 900, 500)
    for (let i = 0; i < 95; i++) {
        let x = i * 167 % 900,
            y = i * 113 % 500;
        circle(x, y, 3, '#c0e88d');
        circle(x + 5, y - 3, 2, '#b6e387');
        if (i % 7 === 0) {
            for (let j = 0; j < 5; j++) circle(x + 5 * Math.cos(j * 1.257), y + 5 * Math.sin(j * 1.257), 4, '#fffde7');
            circle(x, y, 3, '#ffce48')
        }
    }
    const radius = leaderSize() / 2
    let k = 0,
        len = 0
    tail.forEach((i, j) => {
        while (k + 1 < path.length && len < radius + 13 + j * 31) {
            len += dist(path[k], path[k + 1]);
            k++
        }
        fruit(i, path[k].x, path[k].y, 34)
    })
    for (let f of fruits) fruit(f.i, f.x, f.y, 46)
    for (let f of fruits) label(f.x, f.y - 33, (f.n < points ? '✓ ' : f.n === points ? '= ' : '! ') + f.n, f.n < points ? '#14844b' : f.n === points ? '#ae7300' : '#d03e36')
    if (star) {
        circle(star.x, star.y, 26, '#fff');
        c.font = '32px Arial';
        c.fillText('⭐', star.x, star.y);
        label(star.x, star.y - 36, '+' + cfg.救援加分, '#b47700')
    }
    let {
        x,
        y
    } = player, l = data.levels[data.pick]
    circle(x, y, radius + 5, shield > 0 ? '#46bdff' : '#6445cb');
    circle(x, y, radius + 1, 'white');
    fruit(data.pick, x, y, leaderSize(), l)
    if (l >= 2)
        for (let i = 0; i < 4; i++) {
            c.fillStyle = l === 3 ? '#008ba8' : l === 4 ? '#c33be4' : '#ffac00';
            c.font = '20px Arial';
            c.fillText('✦', x + (radius + 6) * Math.sin(time * 2 + i * 1.57), y + (radius + 6) * Math.cos(time * 2 + i * 1.57))
        }
    label(x, y - radius - 17, points, '#5831ac')
    for (let f of fx) {
        c.font = 'bold 24px Arial';
        c.strokeStyle = 'white';
        c.lineWidth = 5;
        c.fillStyle = f.n > 0 ? '#08733d' : '#de2318';
        let s = (f.n > 0 ? '+' : '') + f.n,
            yy = Math.max(17, f.y - 80 + f.t * 70);
        c.strokeText(s, f.x, yy);
        c.fillText(s, f.x, yy)
    }
}
