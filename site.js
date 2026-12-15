// pc.ranonlineofficial.com: menu dropdowns, the hero speech bubble, GCash copy buttons.
(() => {
  // Only one menu dropdown open at a time; close on outside click or Escape.
  const drops = [...document.querySelectorAll('.menu details')];
  drops.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) drops.forEach(o => { if (o !== d) o.open = false; });
  }));
  document.addEventListener('click', e => {
    drops.forEach(d => { if (!d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') drops.forEach(d => { d.open = false; });
  });

  // Speech bubble types its line, as on the original site.
  const bubble = document.querySelector('.bubble span');
  if (bubble) {
    const line = bubble.dataset.say || bubble.textContent;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still) {
      let i = 0;
      bubble.textContent = '';
      const tick = () => {
        bubble.textContent = line.slice(0, ++i);
        if (i < line.length) setTimeout(tick, 70);
        else setTimeout(() => { i = 0; tick(); }, 4000);
      };
      setTimeout(tick, 500);
    }
  }

  // Copy GCash number buttons.
  document.querySelectorAll('.copy[data-copy]').forEach(b => {
    b.addEventListener('click', async () => {
      const text = b.dataset.copy;
      try { await navigator.clipboard.writeText(text); }
      catch {
        const t = document.createElement('textarea');
        t.value = text; document.body.append(t); t.select();
        document.execCommand('copy'); t.remove();
      }
      const was = b.textContent;
      b.textContent = 'Copied!'; b.classList.add('done');
      setTimeout(() => { b.textContent = was; b.classList.remove('done'); }, 1600);
    });
  });
})();
