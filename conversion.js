(() => {
  'use strict';
  const recipient = '525539480470';
  const defaultMessage = 'Hola, vi zivcreativo.shop y quiero cotizar mi sistema para mi negocio.';
  const params = new URLSearchParams(location.search);
  const utm = Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k => [k, (params.get(k)||'').trim().slice(0,100)]).filter(([,v]) => v));
  const source = utm.utm_source || 'directo';
  let origin = 'directo';
  const waURL = message => 'https://wa.me/' + recipient + '?text=' + encodeURIComponent(message);
  const sourceLine = utm.utm_source ? '\nFuente: ' + utm.utm_source + (utm.utm_campaign ? ' · ' + utm.utm_campaign : '') : '';
  function track(name, details = {}) {
    const event = {event:name,...utm,source:utm.utm_source||origin,origin,...details};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(event);
    document.dispatchEvent(new CustomEvent('ziv:conversion', {detail:event}));
  }
  document.querySelectorAll('[data-whatsapp]').forEach(a => {
    a.href = waURL(defaultMessage + sourceLine);
    a.addEventListener('click', () => track('whatsapp_click'));
  });
  document.querySelectorAll('[data-quote]').forEach(a => {
    a.addEventListener('click', () => {
      if(a.dataset.need){
        const option = document.querySelector('[data-need-option="' + a.dataset.need + '"]');
        if(option) option.checked=true;
        origin='servicio:'+a.dataset.need;
      } else if(a.dataset.origin) origin=a.dataset.origin;
      track('quote_click',{need:a.dataset.need||''});
    });
  });
  document.addEventListener('ziv:demo-completed',()=>{origin='demo';track('demo_completed');});
  function openLegal(){if(['#privacidad','#terminos'].includes(location.hash))document.getElementById(location.hash.slice(1)).open=true;}
  window.addEventListener('hashchange',openLegal);openLegal();
  const form=document.getElementById('quote-form');
  const result=document.getElementById('quote-result');
  const send=document.getElementById('quote-whatsapp');
  const statusTitle=document.getElementById('quote-status-title');
  const statusText=document.getElementById('quote-status-text');
  const submit=form.querySelector('button[type=submit]');
  const endpoint=form.dataset.leadEndpoint.trim();
  let requestId=null, submitting=false, saved=false;
  const uuid=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
  const setState=(state,title,description)=>{result.dataset.state=state;statusTitle.textContent=title;statusText.textContent=description;result.hidden=false;};
  function revealWA(){send.hidden=false;}
  form.querySelectorAll('input[required]:not([type=tel])').forEach(input=>input.addEventListener('input',()=>input.setCustomValidity('')));
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(submitting||saved)return;
    for(const input of form.querySelectorAll('input[required]:not([type=tel])'))input.setCustomValidity(input.value.trim()?'':'Completa este campo.');
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const value=key=>String(data.get(key)||'').trim();
    requestId=requestId||uuid();
    const lead={id:requestId,nombre:value('nombre'),negocio:value('negocio'),telefono:value('telefono'),producto:value('producto'),canales:data.getAll('canales'),necesidades:data.getAll('necesidades'),ciudad:value('ciudad'),fuente:utm.utm_source||origin,origen:origin,utm,website:value('website')};
    const list=items=>items.length?items.join(', '):'Sin especificar';
    const message=[defaultMessage,'','Nombre: '+lead.nombre,'Negocio: '+lead.negocio,'WhatsApp: '+lead.telefono,'Vendo: '+lead.producto,'Canales actuales: '+list(lead.canales),'Necesito: '+list(lead.necesidades),'Ciudad: '+(lead.ciudad||'Sin especificar'),'Fuente: '+lead.fuente,...(origin!=='directo'?['Origen de cotización: '+origin]:[]),...Object.entries(utm).filter(([key])=>key!=='utm_source').map(([key,val])=>key+': '+val)].join('\n');
    send.href=waURL(message);
    track('quote_form_submitted');
    // If no service is configured, communicate the truth rather than claim to have saved the data.
    if(!endpoint){
      setState('error','¡Tu cotización está lista!','Para recibir tus datos, abre WhatsApp y pulsa Enviar. Por el momento no se guardan en la web.');
      revealWA();
      track('whatsapp_click',{placement:'quote_form'});
      window.open(send.href,'_blank','noopener');
      return;
    }
    submitting=true;submit.disabled=true;send.hidden=true;submit.textContent='Enviando cotización…';
    setState('pending','Estamos recibiendo tu cotización…','Espera un momento. Tus datos se están enviando de forma segura.');
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(lead),signal:controller.signal,redirect:'follow',credentials:'omit'});
      const payload=await response.json();
      if(!response.ok||payload?.ok!==true||payload?.saved!==true)throw new Error(payload?.error||'guardado no confirmado');
      saved=true;
      setState('success','¡Listo! Recibí tus datos.','Te escribo por WhatsApp para armar tu propuesta.');
      track('quote_saved',{notified:payload.notified===true});
      if(payload.notified!==true)track('lead_notification_failed');
    } catch(error){
      setState('error','No pudimos confirmar el guardado.','Tus respuestas siguen completas. Adelanta por WhatsApp para que Ismael las reciba o vuelve a intentar.');
      track('lead_save_failed',{reason:error?.name==='AbortError'?'timeout':'unconfirmed'});
    } finally {
      clearTimeout(timeout);submitting=false;submit.disabled=saved;submit.textContent=saved?'Cotización recibida':'Quiero mi cotización';revealWA();
    }
  });
  send.addEventListener('click',()=>track('whatsapp_click',{placement:'quote_result'}));
  form.addEventListener('input',()=>{if(!submitting){saved=false;requestId=null;result.hidden=true;send.removeAttribute('href');submit.disabled=false;submit.textContent='Quiero mi cotización';}});
  submit.disabled=false;
})();
