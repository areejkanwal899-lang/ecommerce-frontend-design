// Image gallery (product details)
document.querySelectorAll('.thumbs .thumb').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.thumbs .thumb').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const main = document.querySelector('.gallery .main img');
    const img = t.querySelector('img');
    if (main && img) main.src = img.src;
  });
});

// Tabs
document.querySelectorAll('.tab-head a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.tab-head a').forEach(x => x.classList.remove('active'));
    a.classList.add('active');
  });
});

// Filter group collapse toggle
document.querySelectorAll('.filter-group h4').forEach(h => {
  h.addEventListener('click', () => {
    const g = h.parentElement;
    g.classList.toggle('collapsed');
    [...g.children].forEach(c => { if (c !== h) c.style.display = g.classList.contains('collapsed') ? 'none' : ''; });
  });
});
