'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu(){menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Abrir menú');mobileNav.hidden=true;}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');mobileNav.hidden=!open;});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches)closeMenu();});

const progress=document.querySelector('.reading-progress');
const navLinks=[...document.querySelectorAll('.desktop-nav a')];
const navSections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
let scrollQueued=false;
function updateProgress(){const height=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${height>0?Math.min(1,Math.max(0,scrollY/height)):0})`;let active=null;for(const section of navSections){if(section.getBoundingClientRect().top<=innerHeight*.35)active=section.id;}navLinks.forEach(a=>{if(a.getAttribute('href')==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});scrollQueued=false;}
window.addEventListener('scroll',()=>{if(!scrollQueued){requestAnimationFrame(updateProgress);scrollQueued=true;}},{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();
document.querySelector('#year').textContent=String(new Date().getFullYear());

const phaseTabs=[...document.querySelectorAll('[data-phase]')];
function selectPhase(tab,focus=false){phaseTabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});if(focus)tab.focus();}
phaseTabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectPhase(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%phaseTabs.length;if(e.key==='ArrowLeft')next=(index-1+phaseTabs.length)%phaseTabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=phaseTabs.length-1;if(next!==undefined){e.preventDefault();selectPhase(phaseTabs[next],true);}});});

const areas={
sueno:{eyebrow:'SUEÑO E INSOMNIO',title:'Comprender tus noches también es mirar tus días.',body:'<p>En la valoración exploramos cómo duermes, desde cuándo tienes dificultades y cómo repercuten durante el día. Revisamos ritmos, hábitos, medicación y circunstancias que puedan estar manteniendo el problema.</p><ul><li><strong>Historia del sueño:</strong> horarios, despertares, descanso y funcionamiento diurno.</li><li><strong>Valoración clínica:</strong> salud física, posibles trastornos del sueño y factores emocionales.</li><li><strong>Plan individual:</strong> intervenciones sobre el insomnio y seguimiento según tu situación.</li></ul><p>Si encaja contigo, podemos valorar un recorrido específico como Sueño Reparador 90.</p>'},
ansiedad:{eyebrow:'ANSIEDAD E HIPERACTIVACIÓN',title:'Cuando la alerta no encuentra descanso.',body:'<p>Podemos empezar por poner palabras a lo que te ocurre: preocupación, tensión, crisis de pánico, evitación o sensación de estar siempre pendiente de todo.</p><ul><li><strong>Comprender:</strong> qué dispara la activación y qué la mantiene.</li><li><strong>Explorar:</strong> cómo se relaciona con tu sueño, tu salud y tu historia.</li><li><strong>Acompañar:</strong> psicoterapia, recursos de regulación y tratamiento médico cuando esté indicado.</li></ul><p>El objetivo y el ritmo se acuerdan a partir de tu valoración.</p>'},
agotamiento:{eyebrow:'AGOTAMIENTO MENTAL Y CUERPO',title:'Cuando sostenerlo todo empieza a pasar factura.',body:'<p>El cansancio persistente merece una valoración amplia. En consulta exploramos el descanso, las demandas diarias, el estado de ánimo, los tratamientos y los antecedentes médicos.</p><ul><li><strong>Contexto:</strong> carga laboral, responsabilidades, relaciones y margen de recuperación.</li><li><strong>Salud física:</strong> revisar la información disponible y valorar coordinación médica si hace falta.</li><li><strong>Cuidado:</strong> acordar objetivos realistas y trabajar sobre los factores que podamos modificar.</li></ul><p>Los síntomas físicos se valoran en su contexto; el malestar emocional es una parte de esa evaluación.</p>'},
animo:{eyebrow:'ESTADO DE ÁNIMO',title:'Encontrar una orientación cuando todo se hace cuesta arriba.',body:'<p>Valoramos tristeza, pérdida de interés, irritabilidad, cambios de energía o fluctuaciones del ánimo. Tu historia y la evolución de los síntomas ayudan a comprender el conjunto.</p><ul><li><strong>Evaluación:</strong> síntomas actuales, episodios previos y repercusión en el día a día.</li><li><strong>Tratamiento:</strong> revisar las opciones médicas y psicoterapéuticas que puedan ser útiles.</li><li><strong>Continuidad:</strong> observar la respuesta y ajustar el plan de forma individual.</li></ul><p>También atiendo trastorno bipolar y consultas para revisar un diagnóstico o un tratamiento previo.</p>'},
trauma:{eyebrow:'TRAUMA, APEGO Y RELACIONES',title:'Dar un lugar a lo vivido, a tu ritmo.',body:'<p>Algunas experiencias siguen influyendo en cómo te sientes, en la relación contigo y en tus vínculos. La psicoterapia ofrece un espacio para explorarlas de forma cuidadosa.</p><ul><li><strong>Seguridad:</strong> construir un vínculo terapéutico y recursos que te ayuden en el presente.</li><li><strong>Comprensión:</strong> reconocer patrones emocionales y relacionales.</li><li><strong>Proceso:</strong> adaptar el trabajo a tu momento y a los objetivos acordados.</li></ul><p>Mi formación en psicoterapia integradora y en el método PARCUVE forma parte de esta mirada.</p>'}
};
const legal={
consulta:{eyebrow:'INFORMACIÓN PROFESIONAL',title:'Sobre esta consulta.',body:'<p><strong>Dra. Elena Maricalva Díez</strong><br>Médica especialista en Psiquiatría y psicoterapeuta.<br>NIF: 71172072K · Email: dramaricalva@gmail.com</p><p>Títulos de Medicina y de Médica Especialista en Psiquiatría expedidos en España. Colegiada n.º 434307910 del Col·legi Oficial de Metges de Tarragona. Normas profesionales: Codi de Deontologia del Consell de Col·legis de Metges de Catalunya (DOGC n.º 8577, de 4 de enero de 2022).</p><p>Atención privada a personas adultas mediante videoconsulta y atención presencial en Mediterrani Salut, Avinguda de la Generalitat, 165 A, 43500 Tortosa.</p><p>Las reservas online, los pagos y las condiciones de la cita se gestionan a través de Doctoralia. Para la atención presencial, consulta con Mediterrani Salut.</p><p>La información de esta web es orientativa y no sustituye a una valoración médica individual.</p>'},
privacidad:{eyebrow:'PRIVACIDAD',title:'Tu información, con cuidado.',body:'<p><strong>Responsable:</strong> Elena Maricalva Díez, médica especialista en Psiquiatría. NIF: 71172072K. Contacto: dramaricalva@gmail.com.</p><p><strong>Formulario de Sueño Reparador 90.</strong> Si lo rellenas, se tratan tu nombre, tus datos de contacto y tus respuestas breves sobre el sueño, la medicación y el estado de ánimo. Son datos de salud.</p><ul><li><strong>Para qué:</strong> valorar si el programa puede encajar contigo y contactarte para una llamada de valoración. No se usan para publicidad.</li><li><strong>Base legal:</strong> tu consentimiento explícito (artículo 9.2.a del RGPD), que puedes retirar cuando quieras.</li><li><strong>Cómo se envía:</strong> esta web no guarda tus respuestas. Al pulsar «Enviar por WhatsApp» se abre WhatsApp con tu mensaje preparado y eres tú quien lo envía. WhatsApp (Meta) trata ese mensaje según sus propias condiciones.</li><li><strong>Reserva de la llamada:</strong> si eliges una hora, la cita se reserva en Google Calendar, que registra tu nombre, tu email y la hora elegida y te envía la confirmación con el enlace de Google Meet. Google trata esos datos según su <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">política de privacidad</a>.</li><li><strong>Cuánto tiempo:</strong> si no inicias el programa, la solicitud se borra en un plazo máximo de 6 meses. Si lo inicias, pasa a formar parte de tu historia clínica.</li><li><strong>Tus derechos:</strong> acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo a dramaricalva@gmail.com. También puedes reclamar ante la Agencia Española de Protección de Datos.</li></ul><p><strong>Visitas.</strong> La web utiliza un contador propio de vistas de página. Solo guarda totales por día; no utiliza cookies de seguimiento ni guarda nombres, correos electrónicos, direcciones IP o información clínica. Se respetan las señales de privacidad del navegador y las estadísticas son de acceso privado.</p><p><strong>Reservas.</strong> Al reservar se abre Doctoralia, donde se aplican sus condiciones y su política de privacidad. Los enlaces a Mediterrani Salut llevan a la web del centro.</p>'}
};
const dialog=document.querySelector('#detail-dialog');
const dialogTitle=document.querySelector('#dialog-title');
const dialogBody=document.querySelector('#dialog-body');
let previousFocus=null;
function openDetail(content,book=true){if(!content)return;previousFocus=document.activeElement;document.querySelector('#dialog-eyebrow').textContent=content.eyebrow;dialogTitle.textContent=content.title;dialogBody.innerHTML=content.body;document.querySelector('#dialog-book').hidden=!book;dialog.showModal();document.body.classList.add('dialog-open');dialog.scrollTop=0;document.querySelector('.dialog-close').focus();}
function closeDetail(){dialog.close();}
document.querySelectorAll('[data-area]').forEach(b=>b.addEventListener('click',()=>openDetail(areas[b.dataset.area])));
document.querySelectorAll('[data-legal]').forEach(b=>b.addEventListener('click',()=>openDetail(legal[b.dataset.legal],false)));
document.querySelector('.dialog-close').addEventListener('click',closeDetail);
document.querySelector('.dialog-dismiss').addEventListener('click',closeDetail);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');previousFocus?.focus();});


/* Sueño Reparador 90: solicitud de valoración por WhatsApp. La web no guarda las respuestas. */
const sr90Form=document.querySelector('#sr90-form');
if(sr90Form){
  const WHATSAPP_NUMBER='34603158497';
  const status=sr90Form.querySelector('.form-status');
  const thanks=document.querySelector('#sr90-gracias');
  sr90Form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!sr90Form.checkValidity()){status.textContent='Revisa el formulario: falta alguna respuesta o el consentimiento.';sr90Form.reportValidity();return;}
    const f=new FormData(sr90Form);
    const lines=['Hola, Elena. Quiero solicitar una valoración para Sueño Reparador 90.','',
      'Nombre: '+f.get('nombre'),'Email: '+f.get('email'),'Teléfono: '+f.get('telefono'),
      'Noches por semana que duermo mal: '+f.get('noches'),'Desde cuándo: '+f.get('duracion'),
      'Tomo algo para dormir: '+f.get('medicacion'),'Ansiedad o ánimo bajo: '+f.get('animo'),
      'Disposición a invertir en el tratamiento: '+f.get('inversion'),'La decisión depende solo de mí: '+f.get('decision')];
    window.open('https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
    status.textContent='Se ha abierto WhatsApp con tu mensaje preparado. Solo falta que pulses enviar.';
    if(thanks){thanks.hidden=false;thanks.focus();}
  });
}
