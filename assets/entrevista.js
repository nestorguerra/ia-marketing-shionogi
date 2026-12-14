(function hospital(){
  'use strict';
  const profiles = [
    {name:'Enfermedades Infecciosas',focus:'el alcance del mensaje y la evidencia que lo sustenta',objection:['¿A qué población concreta se refiere la frase y dónde puedo comprobarlo?','¿Qué parte del apartado 4.1 permite generalizarlo a todas las infecciones hospitalarias?'],
      event:'una sesión bibliográfica',question:'¿Qué ocurrió cuando quisiste volver a consultar el documento que comentasteis en la última sesión bibliográfica?',
      routes:[
        ['Localicé el resumen, pero eché en falta la referencia original.','¿Qué hiciste para reconstruir de dónde salía la afirmación?','Faltaba la referencia del documento primario.','Incluir la referencia y el apartado podría facilitar la revisión.','¿Cómo compruebas el origen de una afirmación después de una sesión?'],
        ['El documento estaba completo, pero disponía de poco tiempo.','¿Qué consultaste primero con el tiempo que tenías?','El tiempo disponible condicionó la lectura.','Una entrada breve con acceso al original podría ayudar.','¿En qué momento vuelves al documento completo?']
      ]},
    {name:'Farmacia Hospitalaria',focus:'la versión del documento y la trazabilidad de la fuente',objection:['¿Cómo identifico qué documento está vigente cuando recibo dos versiones?','¿Qué fuente y qué fecha justifican que el alcance de esta frase coincida con el de la ficha vigente?'],
      event:'una revisión de fuentes',question:'Piensa en la última revisión de un material formativo. ¿Cómo comprobaste qué versión podías utilizar?',
      routes:[
        ['Había dos versiones y no sabía cuál seguía vigente.','¿Cómo resolviste la discrepancia entre las dos versiones?','La fecha y la versión no quedaban claras.','Una fecha visible y un enlace al original podrían evitar confusiones.','¿Qué señal te permite identificar una versión vigente?'],
        ['Encontré la versión, pero el enlace no se abría desde la sala.','¿Qué alternativa utilizaste en aquel momento?','El acceso al original falló en la sala.','Un extracto fechado y una vía alternativa de acceso podrían servir de apoyo.','¿En qué circunstancias se interrumpe el acceso al material?']
      ]},
    {name:'Medicina Intensiva',focus:'la información que se pierde en una presentación breve',objection:['¿Qué tendría que recordar al salir de una sesión de diez minutos?','Si reducimos esto a una frase, ¿cómo impedimos que se omitan las restricciones de la indicación?'],
      event:'un encuentro entre turnos',question:'En la última formación entre turnos, ¿qué hiciste con el material al volver a tu actividad?',
      routes:[
        ['Me incorporé al final y solo vi la diapositiva de cierre.','¿Cómo recuperaste el contexto que te faltaba?','Una incorporación tardía dejó un vacío de contexto.','Un acceso al contexto desde la última diapositiva podría ser útil.','¿Qué suele quedar fuera cuando se acorta una sesión?'],
        ['Necesité compartir la fuente con el turno siguiente.','¿Cómo trasladabas el documento a quienes no habían estado?','El equipo necesitaba reencontrar una fuente común.','Un acceso estable al documento fechado podría facilitar el relevo.','¿Cómo se enteran de una actualización quienes no asistieron?']
      ]},
    {name:'Medicina Interna',focus:'la comprensión del vocabulario y los límites de la afirmación',objection:['¿Significa lo mismo «hospitalaria» que la población que describe la ficha?','¿Qué matiz de la población desaparecería si presentáramos este mensaje sin su contexto?'],
      event:'una reunión entre servicios',question:'Recuerda la última sesión con otros servicios. ¿Qué parte del material necesitaste aclarar después?',
      routes:[
        ['Tuve que preguntar por varias siglas del resumen.','¿Cómo averiguaste qué significaban en ese contexto?','El vocabulario dificultó la primera lectura.','Una explicación breve de las siglas podría reducir preguntas evitables.','¿Qué término convendría explicar la primera vez que aparece?'],
        ['Entendí el texto, pero no a quién se dirigía la conclusión.','¿En qué parte del documento buscaste esa precisión?','El alcance del mensaje quedó ambiguo.','Indicar el alcance junto a la frase podría evitar interpretaciones demasiado amplias.','¿Qué información necesitas para situar una conclusión en su contexto?']
      ]}
  ];
  const resolution = [
    ['Consulté la fuente original y contrasté la información.','Interesa saber cómo se localizó el original.'],
    ['Lo aclaré hablando con una persona del equipo.','Conviene explorar el papel de la conversación entre colegas.'],
    ['Lo dejé para después y quedó sin resolver.','Queda por entender cuándo se retoma una duda.']
  ];
  const exceptions = [
    ['En otra sesión el documento ya incluía el contexto y el enlace que necesitaba.','Existe un contraejemplo. Comprueba qué cambió en la pieza.'],
    ['La diferencia fue el tiempo disponible para revisarlo con el equipo.','El formato quizá no explique por sí solo la barrera.'],
    ['No recuerdo un caso distinto.','No recordar una excepción no demuestra que la barrera sea universal.']
  ];
  const roles=['poca','amplia'];
  const badQuestions = [
    ['¿Verdad que un resumen de una página os ahorraría tiempo?','Presupone que falta tiempo y propone la solución antes de escuchar.'],
    ['¿Te resultó difícil porque faltaba una herramienta mejor?','Introduce una causa que la persona no ha mencionado.'],
    ['Entonces, ¿todos los hospitales tienen ese problema?','Invita a generalizar una experiencia individual.']
  ];
  const lastQuestions = [
    '¿Recuerdas otra ocasión en la que tuvieras la fuente a mano y aun así algo te resultara difícil?',
    '¿Cuándo fue diferente, aunque no pudieras comentarlo con otra persona?',
    '¿Recuerdas otra sesión en la que sí pudieras aclararlo en el momento?'
  ];
  function create({app,e,icon,copyText,flashCopiedButton,toast,saveFile,link}) {
    let who=1, answers=[], active=false, started=false, speaking=false;
    const profile=()=>profiles[who];
    const synth=window.speechSynthesis;
    const voice=()=>synth?.getVoices().filter(v=>v.localService&&/^es[-_]/i.test(v.lang)).sort((a,b)=>Number(b.lang==='es-ES')-Number(a.lang==='es-ES'))[0];
    const cancelVoice=()=>{if(speaking&&synth)synth.cancel();speaking=false};
    function stop(){
      active=false;
      cancelVoice();
      synth?.removeEventListener?.('voiceschanged',syncVoice);
    }
    function syncVoice(){
      const b=app.querySelector('[data-sim="voz"]');
      if(!active||!b)return;
      const available=!!voice()&&!!window.SpeechSynthesisUtterance;
      b.hidden=!available;
      b.innerHTML=icon(speaking?'pause':'play')+'<span>'+(speaking?'Detener audio':'Escuchar pregunta')+'</span>';
      const label=app.querySelector('[data-voice-note]');
      if(label)label.textContent=available?'Voz local del dispositivo.':'Lectura en pantalla. El navegador no ofrece una voz local en español.';
    }
    function ask(i){
      return [profile().question,profile().routes[answers[0]]?.[1],lastQuestions[answers[1]]][i];
    }
    const choices=i=>[profile().routes,resolution,exceptions][i];
    const exchange=i=>[ask(i),choices(i)[answers[i]][0]];
    const history=()=>answers.map((_,i)=>`<div class="sim-exchange"><b>${i+1} · ${e(ask(i))}</b><p>${e(exchange(i)[1])}</p></div>`).join('');
    function takeaway(){
      const r=profile().routes[answers[0]];
      return [
        ['Observación simulada',r[2]+' '+resolution[answers[1]][1]],
        ['Hipótesis para Marketing',r[3]],
        ['Qué podría contradecirla',exceptions[answers[2]][1]],
        ['Pregunta para contrastar en campo',r[4]]
      ];
    }
    function transcript(){
      return ['SHIONOGI · ENTREVISTA DE AULA · SIMULACIÓN',profile().name+' · Perfil ficticio',
        'Esta ficha no procede de un profesional ni describe la práctica real de un centro.',
        ...answers.map((_,i)=>'Pregunta '+(i+1)+' · '+ask(i)+'\nRespuesta simulada · '+exchange(i)[1]),
        ...takeaway().map(([h,t])=>h+'\n'+t),'Antes de investigar con personas, revisa el objetivo, el consentimiento, la privacidad y los cauces internos aplicables.'
      ].join('\n\n');
    }
    function intro(){
      return `<div class="sim-intro">
        <h2 tabindex="-1" data-sim-focus>Elige a quién vas a entrevistar</h2>
        <p>Ensaya cómo averiguar qué ocurre después de una formación hospitalaria. Elige las respuestas de un perfil ficticio y observa cómo se adapta la siguiente pregunta.</p>
        <fieldset class="sim-identities"><legend class="sr-only">Especialidad simulada</legend>${profiles.map((p,i)=>`
          <label><input type="radio" name="sim-role" value="${i}" ${i===who?'checked':''}><span><b>${e(p.name)}</b><small>${e(p.event)}</small></span></label>`).join('')}</fieldset>
        <p class="sim-notice">${icon('shield')} <span>Simulación local de tres preguntas. Sin grabación, datos personales ni llamadas a servicios de IA. Puedes salir en cualquier momento.</span></p>
        <button class="btn" type="button" data-sim="inicio">Empezar el ensayo ${icon('arrow')}</button>
      </div>`;
    }
    function turn(){
      const i=answers.length;
      return `<div class="sim-turn">
        <div class="sim-meta">${e(profile().name)} · Perfil ficticio</div>
        <div class="sim-progress" aria-label="Pregunta ${i+1} de 3">${[0,1,2].map(j=>`<span class="${j<=i?'lit':''}"></span>`).join('')}</div>
        <div class="sim-count">Pregunta ${i+1} de 3</div>
        <h2 tabindex="-1" data-sim-focus>${e(ask(i))}</h2>
        <div class="sim-play"><button hidden class="btn outline small" type="button" data-sim="voz">Escuchar pregunta</button><small data-voice-note></small></div>
        <fieldset class="sim-choices"><legend>Elige una respuesta simulada</legend>
        ${choices(i).map(([answer],j)=>`<button type="button" data-option="${j}"><span>${e(answer)}</span>${icon('arrow')}</button>`).join('')}</fieldset>
        <details class="sim-bias"><summary>¿Qué pregunta conviene evitar?</summary><p>«${e(badQuestions[i][0])}»</p><p>${e(badQuestions[i][1])}</p></details>
        ${i?`<details class="sim-bias"><summary>Revisar el diálogo anterior</summary>${history()}</details>`:''}
        <div class="case-actions sim-actions"><button type="button" class="btn outline small" data-sim="volver">${icon('left')} ${i?'Volver una pregunta':'Cambiar perfil'}</button>
        <button type="button" class="btn outline small" data-sim="salir">Salir del ensayo</button></div>
      </div>`;
    }
    function summary(){
      return `<div class="sim-summary">
        <div class="sim-meta">${e(profile().name)} · 3 de 3</div>
        <h2 tabindex="-1" data-sim-focus>¿Qué queda por comprobar?</h2>
        <p>Has terminado un ensayo. Las respuestas proceden de un guion ficticio y no representan a ningún hospital.</p>
        <dl>${takeaway().map(([l,t])=>`<div><dt>${e(l)}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>
        <div class="case-actions">
        <button class="btn" type="button" data-sim="descargar">${icon('download')} Descargar ficha TXT</button>
        <button class="btn outline" type="button" data-sim="copiar">${icon('copy')} Copiar entrevista</button></div>
        <details class="sim-bias"><summary>Leer la entrevista completa</summary>${history()}</details>
        <div class="case-actions sim-actions">
        <button type="button" class="btn outline small" data-sim="volver">${icon('left')} Revisar última pregunta</button>
        <button type="button" class="btn soft small" data-sim="reset">${icon('reset')} Probar otro perfil</button></div>
      </div>`;
    }
    function paint(focus=true){
      cancelVoice();
      const host=app.querySelector('#sim-panel');
      if(!host||!active)return;
      host.innerHTML=!started?intro():answers.length<3?turn():summary();
      syncVoice();
      if(focus){
        host.querySelector('[data-sim-focus]')?.focus({preventScroll:true});
        const top=host.getBoundingClientRect().top + scrollY - document.querySelector('.topbar').getBoundingClientRect().height-14;
        window.scrollTo({top:innerWidth>920&&innerHeight>=865?0:Math.max(top,0),behavior:'instant'});
      }
    }
    function mount(){
      active=true;who=1;answers=[];started=false;
      synth?.addEventListener?.('voiceschanged',syncVoice);
      const host=app.querySelector('#sim-panel');
      host.addEventListener('change',ev=>{if(ev.target.name==='sim-role')who=Number(ev.target.value)});
      host.addEventListener('click',async ev=>{
        const b=ev.target.closest('button');
        if(!b||!active)return;
        if(b.dataset.option!==undefined&&answers.length<3){answers.push(Number(b.dataset.option));paint();return}
        switch(b.dataset.sim){
          case 'inicio': started=true;answers=[];paint();break;
          case 'salir': stop();location.hash='#casos/11';break;
          case 'reset':started=false;answers=[];who=(who+1)%profiles.length;paint();break;
          case 'volver':if(answers.length)answers.pop();else started=false;paint();break;
          case 'voz':{
            if(speaking){cancelVoice();syncVoice();break}
            const v=voice();
            if(!v){syncVoice();break}
            const u=new SpeechSynthesisUtterance(ask(answers.length));
            u.voice=v;u.lang=v.lang;u.rate=.97;
            u.onend=u.onerror=()=>{if(b.isConnected){speaking=false;syncVoice()}};
            speaking=true;syncVoice();synth.speak(u);break;
          }
          case 'descargar':saveFile('Entrevista-simulada-'+(who+1)+'.txt',transcript());break;
          case 'copiar':if(await copyText(transcript())){flashCopiedButton(b);toast('Entrevista simulada copiada')}break;
        }
      });
      paint(false);
    }
    function page(){
      return `<section class="wrap page c-page c-sim">
        <a class="text-link" href="#casos/11">${icon('left')} Caso 11 · Volver a la práctica</a>
        <div class="sim-title"><span class="case-kicker">Shionogi · Hospitales</span><h1>Entrevista simulada</h1></div>
        <div class="sim-layout"><section id="sim-panel" class="c-panel"></section>
        <aside class="c-side">
          <section class="c-panel c-accent"><h2>Qué vas a practicar</h2>
            <ol class="c-steps"><li>Empieza por un episodio concreto.</li><li>Profundiza en la respuesta sin sugerir una solución.</li><li>Pide un contraejemplo antes de concluir.</li></ol></section>
          <div class="c-panel"><h2>Después del ensayo</h2><p>Compara la respuesta con lo que documentan las fuentes. ¿Qué pregunta harías en un estudio autorizado?</p>
          ${link('escorial')}${link('guiaVoz')}</div>
        </aside></div>
      </section>`;
    }
    return {page,mount,stop};
  }
  window.EntrevistaShionogi={profiles,roles,create};
})();
