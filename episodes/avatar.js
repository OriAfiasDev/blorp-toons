window.EPISODE = { id: 'avatar', title: 'avatar', duration: 1, lines: [], sfx: [], music: null,
  draw(ctx, t) {
    bgStripes(ctx, '#7b6cf6', '#6a5ae0', 0, -.6);
    ell(ctx, 540, 960, 470, 470); ctx.fillStyle = '#ffe14d'; ctx.fill();
    drawChar(ctx, 'mochi', { x: 860, y: 1080, s: 1.05, expr: 'evil', look: [-.6, -.2], blink: 0, mouth: 0, noShadow: true });
    drawChar(ctx, 'pip', { x: 430, y: 1420, s: 2.1, expr: 'laugh', look: [0, 0], blink: 0, mouth: .7, noShadow: true, noArms: true });
  } };
