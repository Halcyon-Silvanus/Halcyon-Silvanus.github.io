// A projected height field. Cross-sections are painted from back to front,
// so every ridge hides the parts of the surface behind it.
(() => {
  const canvas = document.querySelector('#terrain');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const width = 744, height = 476;
  const { exp, sin, cos } = Math;
  const bell = x => exp(-x * x);
  function elevation(x, z) {
    const u = x + 17 * sin(z * 10 + .9) + 8 * cos(x / 39 + z * 6);
    const summit = 199 * bell((u - 419 + (z - .33) * 298) / 78) * bell((z - .33) / .223);
    const shoulder = 97 * bell((u - 551 - (z - .28) * 185) / 116) * bell((z - .29) / .23);
    const distant = 99 * bell((u - 233 - 160 * z) / 78) * bell((z - .1) / .19);
    const left = 104 * bell((u - 184 + (z - .55) * 227) / 92) * bell((z - .55) / .165);
    const front = 134 * bell((u - 504 - 372 * (z - .74)) / 138) * bell((z - .7) / .175);
    const folds = 15 * sin(x / 46 + z * 10) + 6 * sin(u / 24 - z * 14) + 2 * cos(u / 16 + z * 19);
    return 232 + z * 199 - summit - shoulder - distant - left - front - folds - 15 * cos(x / 66 - z * 5);
  }
  function draw() {
    const scale = Math.min(3, Math.max(1.5, devicePixelRatio * canvas.clientWidth / width * 1.5));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const dark = document.documentElement.dataset.theme === 'dark';
    const paper = getComputedStyle(document.body).backgroundColor;
    const rgb = dark ? '119,173,255' : '31,91,210';
    const ink = opacity => 'rgba(' + rgb + ',' + opacity + ')';
    let seed = 530;
    function rand() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    function line(x, y, a, b) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(a, b);
      ctx.stroke();
    }
    function dot(x, y, radius) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    }
    // Registration grid and sparse samples behind the terrain.
    ctx.fillStyle = ink(.24);
    for (let x = 24; x < width; x += 16) {
      for (let y = 26; y < 390; y += 16) dot(x, y, .85);
    }
    for (let n = 0; n < 940; n++) {
      const x = rand() * width, z = rand() * .55;
      ctx.fillStyle = ink(rand() * .45);
      dot(x, elevation(x, z) - rand() ** 3 * 76, rand() * 1.1 + .25);
    }

    const small = canvas.clientWidth < 480;
    const slices = small ? 72 : 100;
    for (let i = 0; i <= slices; i++) {
      const z = i / slices;
      const path = new Path2D();
      for (let x = 0; x <= width; x += 2) path.lineTo(x, elevation(x, z));
      const cover = new Path2D(path);
      cover.lineTo(width, height);
      cover.lineTo(0, height);
      ctx.fillStyle = paper;
      ctx.fill(cover);
      ctx.lineWidth = (i % 5 === 0 ? 1.05 : .79) * (small ? 1.28 : 1);
      ctx.strokeStyle = ink(.24 + .6 * sin(z * 2.65));
      ctx.stroke(path);
      const step = small ? 11 : 8.2;
      ctx.lineWidth = .55;
      ctx.strokeStyle = ink(.14 + .21 * z);
      for (let j = -20; j < 120; j++) {
        const drift = (j * step - 400) * .29 - 113;
        const x = j * step + z * drift;
        if (x < 0 || x > width) continue;
        const y = elevation(x, z);
        const nx = x - drift / slices;
        if (i) line(x, y, nx, elevation(nx, z - 1 / slices));
        ctx.fillStyle = ink(.28 + rand() * .48);
        dot(x, y, .55 + rand() * .55);
        if (rand() > .65) dot(x + rand() * 4, y - rand() ** 3 * 15, rand() * .95);
      }
    }
    // Survey markers on selected crests.
    for (const [x, z, up] of [[213, .51, 104], [436, .32, 51], [535, .69, 103], [618, .26, 68]]) {
      const y = elevation(x, z);
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = ink(.62);
      ctx.lineWidth = .95;
      line(x, y, x, y - up);
      ctx.setLineDash([]);
      ctx.fillStyle = ink(.9);
      dot(x, y - up, 2.2);
      ctx.fillStyle = paper;
      dot(x, y, 5.8);
      ctx.fillStyle = ink(1);
      dot(x, y, 3.9);
    }
    ctx.globalCompositeOperation = 'destination-in';
    for (const [x, y, stops] of [
      [width, 0, [[0,0], [.12,.15], [.26,.9], [.43,1], [.77,1], [.92,.5], [1,0]]],
      [0, height, [[0,0], [.09,1], [.60,1], [.77,.68], [.88,.02], [1,0]]]
    ]) {
      const mask = ctx.createLinearGradient(0, 0, x, y);
      for (const [at, alpha] of stops) mask.addColorStop(at, ink(alpha));
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, width, height);
    }
  }
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  new ResizeObserver(draw).observe(canvas);
})();
