(() => {
  'use strict';
  const recipient = '525539480470';
  const defaultMessage = 'Hola, vi zivcreativo.shop y quiero cotizar mi sistema para mi negocio.';
  const params = new URLSearchParams(location.search);
  const utm = Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k => [k, (params.get(k)||'').trim().slice(0,100)]).filter(([,v]) => v));
  const source = utm.utm_source || 'directo';
  const waURL = message => 'https://wa.me/' + recipient + '?text=' + encodeURIComponent(message);
  const sourceLine = utm.utm_source ? '\nFuente: ' + utm.utm_source + (utm.utm_campaign ? ' · ' + utm.utm_campaign : '') : '';

  // This is an integration hook, not a connected analytics platform.
  // No form data or contact information is included in events.
  function track(name, details = {}) {
    const event = {event: name, ...utm, source, ...details};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(event);
    document.dispatchEvent(new CustomEvent('ziv:conversion', {detail: event}));
  }
  document.querySelectorAll('[data-whatsapp]').forEach(a => {
    a.href = waURL(defaultMessage + sourceLine);
    a.addEventListener('click', () => track('whatsapp_click'));
  });
  document.querySelectorAll('[data-quote]').forEach(a => {
    a.addEventListener('click', () => {
      if(a.dataset.need){
        const option = document.querySelector('[data-need-option="' + a.dataset.need + '"]');
        if (option) option.checked = true;
      }
      track('quote_click', {need: a.dataset.need || ''});
    });
  });
  document.addEventListener('ziv:demo-completed', () => track('demo_completed'));
  // Open the relevant legal disclosure when clicked.
  function openLegal() {
    if (['#privacidad','#terminos'].includes(location.hash)) {
      document.getElementById(location.hash.slice(1)).open = true;
    }
  }
  window.addEventListener('hashchange',openLegal);
  openLegal();
  const form = document.getElementById('quote-form');
  const result = document.getElementById('quote-result');
  const send = document.getElementById('quote-whatsapp');
  form.querySelectorAll('input[required]:not([type=tel])').forEach(input=>{
    input.addEventListener('input',()=>input.setCustomValidity(''));
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    for (const input of form.querySelectorAll('input[required]:not([type=tel])')) {
      input.setCustomValidity(input.value.trim() ? '' : 'Completa este campo.');
    }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = key => String(data.get(key)||'').trim();
    const list = key => data.getAll(key).join(', ') || 'Sin especificar';
    const message = [
      defaultMessage,'', 'Nombre: '+value('nombre'), 'Negocio: '+value('negocio'),
      'WhatsApp: '+value('telefono'), 'Vendo: '+value('producto'),
      'Canales actuales: '+list('canales'), 'Necesito: '+list('necesidades'),
      'Ciudad: '+(value('ciudad')||'Sin especificar'), 'Fuente: '+source,
      ...Object.entries(utm).filter(([key])=>key!=='utm_source').map(([key,val])=>key+': '+val)
    ].join('\n');
    send.href = waURL(message);
    result.hidden = false;
    track('quote_form_submitted');
    track('whatsapp_click', {placement:'quote_form'});
    // Open synchronously with the submit gesture. If blocked, use the current tab.
    const opened = window.open(send.href, '_blank');
    if (opened) { try { opened.opener = null; } catch {} }
    else window.location.assign(send.href);
  });
  send.addEventListener('click',()=>track('whatsapp_click',{placement:'quote_result'}));
  form.addEventListener('input',()=>{result.hidden=true;send.removeAttribute('href');});
  form.querySelector('button[type=submit]').disabled=false;
})();
