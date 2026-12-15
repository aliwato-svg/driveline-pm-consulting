{
  const HOOK = 'https://automation.yourdomain.com/webhook/lead';
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
  for (const y of document.querySelectorAll('.yr')) y.textContent = new Date().getFullYear();
  const header = document.querySelector('header');
  const menubtn = document.getElementById('menubtn');
  menubtn.addEventListener('click', () => {
    header.classList.toggle('open');
    menubtn.setAttribute('aria-expanded', header.classList.contains('open'));
  });
  const dds = [...document.querySelectorAll('.dd')];
  for (const dd of dds) {
    const b = dd.querySelector('.ddb');
    b.addEventListener('click', e => {
      e.stopPropagation();
      const open = !dd.classList.contains('open');
      for (const o of dds) { o.classList.remove('open'); o.querySelector('.ddb').setAttribute('aria-expanded', 'false'); }
      dd.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open);
    });
  }
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) for (const o of dds) { o.classList.remove('open'); o.querySelector('.ddb').setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') for (const o of dds) { o.classList.remove('open'); o.querySelector('.ddb').setAttribute('aria-expanded', 'false'); } });
  for (const f of document.querySelectorAll('form[data-type]')) {
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const msg = f.querySelector('.msg');
      const data = Object.fromEntries(new FormData(f));
      data.type = f.dataset.type; data.page = location.href;
      if (HOOK.includes('yourdomain')) { msg.textContent = 'Demo mode: the form will work once the automation webhook is connected.'; return; }
      msg.textContent = 'Sending...';
      try {
        const r = await fetch(HOOK, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
        if (!r.ok) throw new Error(r.status);
        f.reset();
        msg.textContent = data.type === 'checklist' ? 'Thanks! Check your inbox for the checklist.' : 'Thanks! I will reply within one working day.';
      } catch (err) { msg.textContent = 'Sorry, that did not send. Please email hello@yourdomain.com.'; }
    });
  }
}
