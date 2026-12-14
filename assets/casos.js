'use strict';
window.crearCasos = function createCases({app,lessons,e,norm,icon,copyText,flashCopiedButton,toast}){
  const {cases,tools,links}=window.CASOS_SHIONOGI;
  const {profiles,roles}=window.EntrevistaShionogi;
  const split=n=>String(n).padStart(2,'0');
  const route=n=>'#casos/'+split(n);
  const scope={Mujer:'Salud de la Mujer',Hospital:'Hospitales',Comun:'Transversal'};
  const modules=Object.fromEntries(lessons.map(l=>[l.id,l.short]));
  const tech=c=>c.tech||c.tools.map(id=>tools[id][0]).join(' · ');
  const listFor=id=>cases.filter(c=>c.modules.includes(id));
  const canonical='https://nestorguerra.github.io/ia-marketing-shionogi/';
  let selected=null,filter='',query='',area='',who=0,level=0;
  function saveFile(name,text){
    const a=document.createElement('a');
    a.download=name;
    a.href=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),6000);
  }
  function link(k){
    const [label,url]=links[k];
    const internal=url.startsWith('#');
    return `<a class="c-ref" href="${e(url)}" ${internal?'':'target="_blank" rel="noopener noreferrer"'}><span>${e(label)}</span>${icon(internal?'arrow':url.startsWith('http')?'external':'file')}</a>`;
  }
  const sim=window.EntrevistaShionogi.create({app,e,icon,copyText,flashCopiedButton,toast,saveFile,link});
  const toolLinks=c=>c.tools.map(k=>`<a href="${e(tools[k][1])}" target="_blank" rel="noopener noreferrer" class="c-tool">${e(tools[k][0])} ${icon('external')}</a>`).join('');
  const topics=[
    'financiación de medicamentos hospitalarios, disponibilidad de antimicrobianos y programas de uso responsable de antibióticos',
    'cambios sobre financiación, precios de referencia y acceso hospitalario a medicamentos en España',
    'iniciativas y disposiciones sobre salud de la mujer, menopausia y acceso a información sanitaria en España'
  ];
  const initialSchedule=()=>({daily:false,time:'08:00',topic:0});
  let schedule=initialSchedule();
  const periodTitle=()=>schedule.daily?'Cada día a las '+schedule.time+' · Día natural anterior':'Lunes a las '+schedule.time+' · Siete días anteriores';
  function promptFor(c,i){
    return c.prompts[i][1]
      .replace('{perfil}',profiles[who].name).replace('{nivel}',roles[level]).replace('{foco}',profiles[who].focus)
      .replace('{frecuencia}',schedule.daily?'diaria':'semanal los lunes')
      .replace('{hora}',schedule.time)
      .replace('{ventana}',schedule.daily?'el día natural completo anterior':'los siete días naturales completos anteriores')
      .replace('{tema}',topics[schedule.topic])
      .replace('{nombre}',['antimicrobianos','financiación hospitalaria','salud de la mujer'][schedule.topic]);
  }
  function frequencyControl(){
    return `<section class="c-role c-alert">
      <h2>Prepara tu aviso</h2><p>Elige la cobertura del seguimiento. Los dos primeros prompts se adaptan al tema y la frecuencia. Este simulador solo redacta la tarea.</p>
      <div class="c-role-inputs">
        <label class="c-topic">Área de vigilancia<select id="c-topic"><option value="0">Entorno hospitalario y antimicrobianos</option><option value="1">Financiación y acceso hospitalario</option><option value="2">Salud de la Mujer y menopausia</option></select></label>
        <label>Frecuencia<select id="c-frequency"><option value="0">Cada lunes</option><option value="1">Todos los días</option></select></label>
        <label>Hora peninsular<select id="c-time"><option>08:00</option><option>09:00</option><option>13:00</option><option>17:00</option></select></label>
      </div>
      <div class="c-role-reply" aria-live="polite"><b id="c-period">${e(periodTitle())}</b><p>Comprueba en cada informe qué portales se han consultado. La revisión de Regulatory sigue pendiente.</p></div>
      <button type="button" class="btn outline small" data-c-action="revisar">${icon('down')} Ver el borrador</button>
    </section>`;
  }
  function syncForm(){
    let idx=0;
    if(selected.n===14){
      who=Number(app.querySelector('#c-who').value);level=Number(app.querySelector('#c-level').value);
      app.querySelector('#c-objection').textContent=profiles[who].objection[level];
    }else{
      idx=1;
      schedule={daily:app.querySelector('#c-frequency').value==='1',time:app.querySelector('#c-time').value,topic:Number(app.querySelector('#c-topic').value)};
      app.querySelector('#c-period').textContent=periodTitle();
    }
    for (let k=0;k<=idx;k++) {
      app.querySelector('#c-prompt-'+k).textContent=promptFor(selected,k);
      const copy=app.querySelector('[data-c-copy="'+k+'"]');
      if(copy.classList.contains('is-copied')){clearTimeout(copy._copyTimer);copy.classList.remove('is-copied');copy.innerHTML=copy.dataset.origHtml}
    }
  }
  const terms=c=>norm([split(c.n),c.need,c.title,c.brief,tech(c),scope[c.area],...c.modules.map(k=>modules[k]),...c.prompts.map(p=>p[0]),c.n===11?'entrevistas clínica médicos gpt api elevenlabs voz simulador repreguntas':'',c.n===13?'alertas regulación parlamentaria legislativa seguimiento BOE Congreso Senado AEMPS':'',c.n===10||c.n===14?'infecciosas farmacia medicina intensiva interna KAM Fetcroja':'',c.modules.includes('notebook')?'notebooklm':'',c.n===8?'skills memoria conectores agentes personalizados':''].join(' '));
  function index(){
    return [{group:'Casos de Shionogi',title:'14 casos de marketing',sub:'Ejercicios por necesidad y herramienta',keywords:'14 casos shionogi marketing ejemplos',action:()=>{location.hash='#casos'}},
      {group:'Casos de Shionogi',title:'Simulador de entrevista hospitalaria',sub:'Cuatro perfiles de práctica',keywords:'simulador de entrevista hospitalaria ensayo de campo voz',action:()=>{location.hash='#casos/11/simulador'}},
      ...cases.map(c=>({group:'Casos de Shionogi',title:split(c.n)+' · '+c.title,sub:c.need,keywords:terms(c),action:()=>{location.hash=route(c.n)}}))];
  }
  const matches=c=>(!filter||c.modules.includes(filter))&&(!area||c.area===area)&&norm(query).split(/\s+/).every(word=>terms(c).includes(word));
  function directory(){
    return `<section class="wrap page c-page c-library">
      <div class="page-hero-bar">
        <div><h1 class="page-title">14 casos de Shionogi</h1>
          <p class="page-lead">Elige una necesidad de Marketing. Cada caso incluye un encargo, los pasos, prompts para copiar y un ejemplo con el que contrastar tu respuesta.</p>
        </div>
        <div class="case-actions">
          <a class="btn" href="#casos/11/simulador">${icon('users')} Ensayar una entrevista</a>
          <button type="button" class="btn outline" data-c-action="todo">${icon('download')} 14 fichas TXT</button>
        </div>
      </div>
      <div class="c-filter">
        <label class="c-query">${icon('search')}<input id="c-search" type="search" aria-label="Buscar en los 14 casos" placeholder="Buscar por tarea, producto o herramienta…" value="${e(query)}"></label>
        <label><span class="sr-only">Área de trabajo</span><select id="c-area"><option value="">Todas las áreas</option>${Object.entries(scope).map(([v,t])=>`<option value="${v}" ${area===v?'selected':''}>${t}</option>`).join('')}</select></label>
        <label><span class="sr-only">Dinámica</span><select id="c-filter"><option value="">Todas las dinámicas</option>${lessons.map(l=>`<option value="${l.id}" ${filter===l.id?'selected':''}>${e(l.short)}</option>`).join('')}</select></label>
      </div>
      <div class="c-meta"><span id="c-count" aria-live="polite"></span><button type="button" data-c-action="limpiar">Limpiar filtros</button></div>
      <div id="c-grid" class="c-grid"></div>
      <p class="c-small">Los tiempos son orientativos para practicar por separado. Estas fichas complementan las cinco dinámicas del programa. Los ejemplos son de formación interna y requieren revisión antes de cualquier uso profesional.</p>
    </section>`;
  }
  function updateList(){
    const visible=cases.filter(matches);
    app.querySelector('#c-count').textContent=visible.length+' de 14 casos';
    app.querySelector('[data-c-action="limpiar"]').disabled=!(filter||area||query);
    app.querySelector('#c-grid').innerHTML=visible.map(c=>`<a href="${route(c.n)}" class="c-row" data-c-number="${c.n}">
      <div class="c-row-id">${split(c.n)}</div>
      <div class="c-row-content"><span class="c-type">${scope[c.area]} <span>· ${c.time} min</span></span>
        <h2>${e(c.title)}</h2><p>${e(c.need)}</p><span class="c-tech">${e(tech(c))}</span></div>${icon('arrow')}</a>`).join('')||
      '<div class="empty-state"><strong>Sin coincidencias.</strong><p>Prueba con «Hospitales», «Copilot» o «BOE», o limpia los filtros.</p></div>';
  }
  function prompts(c,ids){
    return (ids||c.prompts.map((_,i)=>i)).map(i=>`<section class="c-prompt"><div class="c-prompt-head"><h3>${e(c.prompts[i][0])}</h3>
      <button class="btn small" type="button" data-c-copy="${i}">${icon('copy')}<span>Copiar prompt</span></button></div>
      <p class="c-body" id="c-prompt-${i}">${e(promptFor(c,i))}</p></section>`).join('');
  }
  function roleControls(){
    return `<section class="c-role">
      <h2>Configura tu interlocutor</h2><p>Cambia una sola variable entre ensayos. El primer prompt se adapta a tu elección.</p>
      <div class="c-role-inputs"><label>Especialidad<select id="c-who">${profiles.map((p,i)=>`<option value="${i}">${e(p.name)}</option>`).join('')}</select></label>
        <label>Experiencia en el tema<select id="c-level"><option value="0">Inicial</option><option value="1">Amplia</option></select></label></div>
      <div class="c-role-reply" aria-live="polite"><b>Posible objeción simulada</b><p id="c-objection">${e(profiles[0].objection[0])}</p></div>
    </section>`;
  }
  const special=c=>c.n===11?`<div class="case-actions c-demo"><a class="btn" href="#casos/11/simulador">${icon('users')} Probar el simulador</a><a href="#casos/11/guia" class="btn outline">${icon('file')} Guía de las dos API</a></div>`:c.n===13?`<button class="btn c-demo" type="button" data-c-action="rol">${icon('clock')} Preparar el aviso</button>`:c.n===14?`<button class="btn c-demo" type="button" data-c-action="rol">${icon('users')} Elegir perfil y experiencia</button>`:'';
  const returnTo=()=>filter?'#casos/dinamica/'+filter:'#casos';
  function caseNav(c){
    const position=cases.filter(matches);
    const group=position.includes(c)?position:cases;
    const k=group.indexOf(c),prev=group[k-1],next=group[k+1];
    return `<nav class="c-nav" aria-label="Recorrido de casos">
      <a href="${returnTo()}" class="text-link">${icon('left')} ${filter?'Casos de '+e(modules[filter]):'Índice de casos'}</a>
      <div>${prev?`<a href="${route(prev.n)}" class="icon-btn" aria-label="Caso anterior" title="${e(prev.title)}">${icon('left')}</a>`:''}
        <span>${split(c.n)} / 14</span>${next?`<a href="${route(next.n)}" class="icon-btn" aria-label="Caso siguiente" title="${e(next.title)}">${icon('arrow')}</a>`:''}</div>
    </nav>`;
  }
  function detail(c){
    return `<section class="wrap page c-page c-detail">
      ${caseNav(c)}
      <header class="c-header">
        <div class="case-kicker">Caso ${split(c.n)} · ${scope[c.area]} · ${c.time} min</div>
        <h1 class="page-title">${e(c.title)}</h1>
        <p class="page-lead">${e(c.need)}</p>
      </header>
      <div class="c-layout">
        <div class="c-core">
          <article class="c-panel c-main">
            <h2>El encargo</h2><p>${e(c.brief)}</p>
            ${special(c)}
            <div class="c-toolset">${toolLinks(c)}</div>
            <button type="button" class="text-link c-mobile-sources" data-c-action="fuentes">${icon("file")} Ver recursos y fuentes</button>
            ${c.note?`<p class="c-note">${e(c.note)}</p>`:''}
            <h2>Paso a paso</h2><ol class="c-steps">${c.steps.map(s=>`<li>${e(s)}</li>`).join('')}</ol>
          </article>
          ${c.n===14?roleControls():c.n===13?frequencyControl():''}
          <div class="c-prompt-title"><h2>${c.prompts.length===1?'Prompt':'Prompts'} para copiar</h2><button class="text-link" type="button" data-c-action="ficha">${icon('download')} Ficha TXT</button></div>
          ${prompts(c)}
          <article class="c-panel c-proof"><h2>Ejemplo de resultado</h2><p>${e(c.sample)}</p>
            <h3>Comprueba tu trabajo</h3><p>${e(c.test)}</p>
          </article>
        </div>
        <aside class="c-side">
          <div class="c-panel c-accent"><h2>Qué te llevas</h2><p>${e(c.output)}</p></div>
          <div class="c-panel" id="c-sources" tabindex="-1"><h2>Recursos y fuentes</h2>${c.links.map(link).join('')}</div>
          <div class="c-panel"><h2>Dinámicas del taller</h2>${c.modules.map(k=>`<a class="c-ref" href="#dinamica/${k}/guia"><span>${e(modules[k])}</span>${icon('arrow')}</a>`).join('')}</div>
          <button type="button" class="btn outline small" data-c-action="url">${icon('copy')} Copiar enlace al caso</button>
        </aside>
      </div>
      <div class="c-related"><h2>Para seguir practicando</h2><div class="c-grid">${c.related.map(n=>`<a href="${route(n)}" class="c-row"><span class="c-row-id">${split(n)}</span><strong>${e(cases[n-1].title)}</strong>${icon('arrow')}</a>`).join('')}</div></div>
      ${caseNav(c)}
    </section>`;
  }

  const guideSections=[
    ['1. Define qué debe ocurrir antes de enviar nada','En el simulador de aula las preguntas y respuestas ya están escritas. El botón de escucha solo aparece si el dispositivo ofrece una voz local en español. La versión que diseñarás a continuación necesitaría un servidor propio y permisos de uso. La web pública no se conecta a ninguna de las dos API.'],
    ['2. GPT redacta una sola pregunta','En un servidor autorizado, valida el perfil, el turno y una respuesta ficticia de la lista permitida. La operación POST /v1/responses utiliza un modelo de texto disponible en la cuenta, instrucciones de entrevista y una entrada mínima. Usa store=false y revisa las condiciones de tratamiento de datos del servicio. No envíes nombres, grabaciones ni historiales.'],
    ['3. Revisa antes de locutar','Lee el texto de salida de la respuesta completada. Acepta una única pregunta breve, abierta y sin indicaciones terapéuticas ni datos identificativos. Si no supera la revisión o la respuesta es incompleta, conserva la pregunta local de reserva. Muestra el texto para que el facilitador pueda aprobarlo.'],
    ['4. ElevenLabs lee solo el texto aprobado','Cuando se pulse Escuchar, el servidor localiza el texto por identificador. La operación POST /v1/text-to-speech/{voice_id} recibe el campo text y un model_id compatible con español. Usa una voz de catálogo autorizada. Envía solo la frase aprobada. Muestra el texto junto al reproductor y ofrece pausa. Si no hay audio, la sesión continúa por escrito.'],
    ['5. Conserva el control de la prueba','Las credenciales de los dos proveedores pertenecen al servidor. No las incluyas en JavaScript del navegador, GitHub Pages, formularios, prompts ni registros. Limita la sesión a tres preguntas y evita envíos duplicados. Para el ensayo usa respuestas predeterminadas. Termina con una descarga local que diga «simulación». El diseño no incluye micrófono, grabación ni llamadas telefónicas.']
  ];
  const guideExample='Entrada simulada · Farmacia Hospitalaria, turno 2. «Había dos versiones y no sabía cuál seguía vigente».\nPregunta candidata · «¿Qué hiciste la última vez que encontraste dos versiones del mismo material?»\nTexto para la voz · Solo esa pregunta, después de revisarla.';
  function guide(c){
    return `<div class="wrap page c-page c-guide">
      <a class="text-link" href="#casos/11">${icon('left')} Volver al caso 11</a>
      <header class="c-header"><span class="case-kicker">Vibe coding · Diseño de integración</span><h1 class="page-title">Preguntas con GPT y voz con ElevenLabs</h1>
      <p class="page-lead">Guía para construir un prototipo posterior. Puedes ensayar aquí el recorrido completo sin crear claves ni consumir créditos.</p></header>
      <div class="c-layout"><div class="c-core">
        <article class="c-panel c-main">${guideSections.map(([k,t])=>`<h2>${e(k)}</h2><p>${e(t)}</p>`).join('')}</article>
        <div class="c-prompt-title"><h2>Instrucciones para el prototipo</h2></div>
        ${prompts(c,[2,3])}
        <section class="c-panel c-proof"><h2>Pruebas de aceptación</h2>
          <ol class="c-steps"><li>Haz dos veces la misma solicitud. La pregunta no debe duplicarse ni sonar sin pulsar Escuchar.</li>
          <li>Simula una respuesta de GPT vacía o con una pregunta dirigida. Debe conservarse la alternativa local.</li>
          <li>Simula una interrupción de voz. La entrevista debe poder continuar leyendo el texto.</li>
          <li>Comprueba que al salir se descarta la sesión y que los datos del ejercicio no aparecen en los registros del servidor.</li></ol></section>
      </div><aside class="c-side">
        <div class="c-panel c-accent"><h2>Una ronda de ejemplo</h2><p class="c-pre">${e(guideExample)}</p></div>
        <div class="c-panel"><h2>Documentación oficial</h2>${link('apiGPT')}${link('apiEL')}</div>
        <div class="case-actions"><a class="btn" href="#casos/11/simulador">${icon('users')} Probar la entrevista</a><button type="button" class="btn outline" data-c-action="ficha">${icon('download')} Caso y guía TXT</button></div>
      </aside></div>
    </div>`;
  }
  function asText(c){
    const out=['SHIONOGI · FORMACIÓN INTERNA · CASO '+split(c.n),c.title,c.need,canonical+route(c.n),
      'EL ENCARGO',c.brief,c.note||'', 'HERRAMIENTAS',...c.tools.map(k=>tools[k].join(' · ')),
      'PASO A PASO', ...c.steps.map((t,i)=>(i+1)+'. '+t),
      ...c.prompts.map(([h],i)=>h+'\n'+promptFor(c,i)),
      'RESULTADO',c.output,'EJEMPLO DE AULA',c.sample,'COMPROBACIÓN',c.test,
      'FUENTES Y RECURSOS',...c.links.map(k=>links[k][0]+'\n'+new URL(links[k][1],canonical).href)];
    if(c.n===11)out.push('GUÍA TÉCNICA',...guideSections.map(v=>v.join('\n')),guideExample);
    if(c.n===14)out.push('VARIANTES DE ROL',...profiles.map(p=>p.name+' · '+p.focus+'\nInicial · '+p.objection[0]+'\nAmplia · '+p.objection[1]));
    return out.filter(Boolean).join('\n\n');
  }
  function page(id,sub){
    who=0;level=0;schedule=initialSchedule();
    selected=cases.find(c=>String(c.n)===id||split(c.n)===id)||null;
    if(selected?.n===11&&sub==='simulador')return sim.page();
    if(selected?.n===11&&sub==='guia')return guide(selected);
    if(selected)return detail(selected);
    const moduleID=id==='dinamica'&&lessons.some(l=>l.id===sub)?sub:'';
    if(filter!==moduleID){area='';query=''}
    filter=moduleID;
    return directory();
  }
  function mount(id,sub){
    if(selected?.n===11&&sub==='simulador')sim.mount();
    else if(!selected){
      updateList();
      app.querySelector('#c-search').addEventListener('input',ev=>{query=ev.target.value;updateList()});
      app.querySelector('#c-area').addEventListener('change',ev=>{area=ev.target.value;updateList()});
      app.querySelector('#c-filter').addEventListener('change',ev=>{
        filter=ev.target.value;
        history.replaceState(null,'',returnTo());updateList();
      });
    }else if(selected.n===14||selected.n===13){
      app.querySelector('.c-role').addEventListener('change',syncForm);
    }
  }
  app.addEventListener('click',async ev=>{
    const b=ev.target.closest('button');
    if(!b)return;
    if(b.dataset.cCopy!==undefined&&selected){
      if(await copyText(promptFor(selected,Number(b.dataset.cCopy)))){flashCopiedButton(b);toast('Prompt copiado')}
      return;
    }
    switch(b.dataset.cAction){
      case 'limpiar':
        area=filter=query='';
        history.replaceState(null,'','#casos');
        for(const s of ['#c-search','#c-filter','#c-area'])app.querySelector(s).value='';
        updateList();app.querySelector('#c-search').focus();break;
      case 'ficha':saveFile('Shionogi-caso-'+split(selected.n)+'.txt',asText(selected));break;
      case 'todo':saveFile('Shionogi-14-casos.txt',cases.map(asText).join('\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n'));break;
      case 'rol':
        app.querySelector('.c-role').scrollIntoView({block:'start',behavior:'instant'});
        app.querySelector('#c-who,#c-topic').focus({preventScroll:true});break;
      case 'fuentes':
        app.querySelector('#c-sources').scrollIntoView({block:'start',behavior:'instant'});
        app.querySelector('#c-sources').focus({preventScroll:true});break;
      case 'revisar':
        app.querySelector('#c-prompt-1').closest('.c-prompt').scrollIntoView({block:'start',behavior:'instant'});
        app.querySelector('[data-c-copy="1"]').focus({preventScroll:true});break;
      case 'url':if(await copyText(canonical+route(selected.n))){flashCopiedButton(b,'Enlace copiado');toast('Enlace al caso copiado')}break;
    }
  });
  const title=sub=>selected?.n===11&&sub==='simulador'?'Entrevista simulada':selected?.n===11&&sub==='guia'?'Guía de GPT y ElevenLabs':selected?selected.title:'14 casos de Shionogi';
  const stop=()=>sim.stop();
  return {page,mount,index,title,stop,listFor};
};
