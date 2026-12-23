/**
 * ZIV Creativo leads. Deploy as a Google Apps Script web app.
 * Configure private Script Properties SHEET_ID and NOTIFY_TO. Never embed the
 * spreadsheet ID or credentials in the visitor's browser.
 */
const HEADERS = ['ID','Fecha','Nombre','Negocio','WhatsApp','Qué vende','Canales','Necesidades','Ciudad','Fuente','Origen','UTM source','UTM medium','UTM campaign','UTM content','UTM term','Estado','Notificación'];
function out(value){return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);}
function safeCell(value){const s=String(value??'');return /^[=+\-@\t\r]/.test(s)?"'"+s:s;}
function clipped(value,max){return String(value??'').trim().slice(0,max);}
function sheet(name){
  const id=PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if(!id)throw new Error('SHEET_ID_NOT_CONFIGURED');
  const book=SpreadsheetApp.openById(id);
  return book.getSheetByName(name)||book.insertSheet(name);
}
function logFailure(code,id){
  try{sheet('Errores').appendRow([new Date(),String(code),safeCell(id||'')]);}catch(_){console.error(String(code));}
}
function setup(){
  const leads=sheet('Prospectos');
  if(leads.getLastRow()===0){leads.appendRow(HEADERS);leads.setFrozenRows(1);}
  leads.getRange('E:E').setNumberFormat('@');
  const errors=sheet('Errores');
  if(errors.getLastRow()===0){errors.appendRow(['Fecha','Error','ID de solicitud']);errors.setFrozenRows(1);}
}
function doGet(){return out({service:'ziv-leads',ready:true});}
function doPost(e){
  let id='',notified=false,saved=false,lock;
  try{
    const raw=e?.postData?.contents||'';
    if(raw.length>12000)return out({ok:false,error:'invalid_request'});
    const d=JSON.parse(raw);
    id=clipped(d.id,100);
    const nombre=clipped(d.nombre,100),negocio=clipped(d.negocio,100),telefono=clipped(d.telefono,10),producto=clipped(d.producto,180),ciudad=clipped(d.ciudad,100);
    const validId=/^[A-Za-z0-9-]{8,100}$/.test(id);
    if(d.website||!validId||!nombre||!negocio||!/^\d{10}$/.test(telefono)||String(d.telefono).trim().length!==10||!producto)return out({ok:false,error:'invalid_fields'});
    const list=v=>Array.isArray(v)?v.slice(0,15).map(x=>clipped(x,120)).join(', '):'';
    const canales=list(d.canales),necesidades=list(d.necesidades),fuente=clipped(d.fuente,150)||'directo',origen=clipped(d.origen,150)||'directo';
    const utm=d.utm||{};
    lock=LockService.getScriptLock();lock.waitLock(10000);
    setup();
    const leads=sheet('Prospectos');
    const last=leads.getLastRow();
    const duplicate=last>1?leads.getRange(2,1,last-1,1).createTextFinder(id).matchEntireCell(true).findNext():null;
    if(duplicate){const notification=leads.getRange(duplicate.getRow(),18).getValue();return out({ok:true,saved:true,notified:notification==='Enviada',id});}
    leads.appendRow([id,new Date(),...([nombre,negocio,telefono,producto,canales,necesidades,ciudad,fuente,origen,clipped(utm.utm_source,100),clipped(utm.utm_medium,100),clipped(utm.utm_campaign,100),clipped(utm.utm_content,100),clipped(utm.utm_term,100)].map(safeCell)),'Nuevo','Pendiente']);
    const row=leads.getLastRow();
    saved=true;
    try{
      // Alerts go only to the account specified by the owner.
      const to=PropertiesService.getScriptProperties().getProperty('NOTIFY_TO');
      if(!to)throw new Error('NOTIFY_TO_NOT_CONFIGURED');
      MailApp.sendEmail({to,subject:'ZIV: nueva cotización de '+negocio.replace(/[\r\n]/g,' '),body:['Nueva cotización de zivcreativo.shop','Nombre: '+nombre,'Negocio: '+negocio,'WhatsApp: '+telefono,'Vende: '+producto,'Canales: '+canales,'Necesidades: '+necesidades,'Ciudad: '+ciudad,'Fuente: '+fuente,'Origen: '+origen,'ID: '+id].join('\n')});
      leads.getRange(row,18).setValue('Enviada');notified=true;
    }catch(_){leads.getRange(row,18).setValue('ERROR: revisar pestaña Errores');logFailure('notification_failed',id);}
    return out({ok:true,saved:true,notified,id});
  }catch(_){logFailure('save_failed',id);return out({ok:saved,saved,notified,error:saved?undefined:'save_failed',id});}
  finally{if(lock)try{lock.releaseLock();}catch(_){}}
}
