{
  const HOOK = 'https://automation.yourdomain.com/webhook/lead';
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
  for (const y of document.querySelectorAll('.yr')) y.textContent = new Date().getFullYear();
  const menu = document.getElementById('menu');
  if (menu) menu.addEventListener('click', () => {
    const h = document.querySelector('header');
    h.classList.toggle('open');
    menu.setAttribute('aria-expanded', h.classList.contains('open'));
  });
  for (const f of document.querySelectorAll('form[data-type]')) {
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const msg = f.querySelector('.msg');
      const data = Object.fromEntries(new FormData(f));
      data.type = f.dataset.type;
      data.page = location.href;
      if (HOOK.includes('yourdomain')) { msg.textContent = 'Demo mode: connect the n8n webhook to receive this form.'; return; }
      msg.textContent = 'Sending...';
      try {
        const r = await fetch(HOOK, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
        if (!r.ok) throw new Error(r.status);
        f.reset();
        msg.textContent = data.type === 'checklist' ? 'Thanks! Check your inbox for the checklist.' : 'Thanks! I will reply within one working day.';
      } catch (err) {
        msg.textContent = 'Sorry, that did not send. Please email hello@yourdomain.com.';
      }
    });
  }
}
