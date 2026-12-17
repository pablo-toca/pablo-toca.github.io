(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const face = $('#face'), dotsGroup = $('#faceDots'), linesGroup = $('#faceLines');
  // Deterministic facial landmark mesh: decorative front-facing face, not a live webcam model.
  const points=[]; const cx=260, cy=305;
  for(let row=0; row<17; row++){
    const y=95+row*25; const t=(y-cy)/235; const half=150*Math.sqrt(Math.max(.05,1-t*t));
    const count=Math.max(5,Math.round(half/15));
    for(let i=0;i<=count;i++){
      const x=cx-half+(2*half*i/count); let yy=y;
      if(row<4) yy += Math.abs(x-cx)*.045;
      if(row>12 && Math.abs(x-cx)<42) yy-=Math.max(0,42-Math.abs(x-cx))*.18;
      points.push({x,y:yy,row,col:i});
    }
  }
  // Add eye, brow, nose and mouth landmarks for a denser mesh around key features.
  [[145,260,11,6],[375,260,11,6],[260,350,8,7],[260,405,12,4],[188,220,9,3],[332,220,9,3]].forEach(([x,y,n,m])=>{for(let r=-m;r<=m;r++)for(let c=-n;c<=n;c++){if((c*c)/(n*n)+(r*r)/(m*m)<=1)points.push({x:x+c*5,y:y+r*5,row:99,col:99})}});
  const unique=[]; const seen=new Set(); points.forEach(p=>{const k=`${Math.round(p.x/3)}:${Math.round(p.y/3)}`;if(!seen.has(k)){seen.add(k);unique.push(p)}});
  unique.forEach((p,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',i%9===0?'2.1':'1.25');c.setAttribute('opacity',String(.38+(i%5)*.11));dotsGroup.append(c)});
  // Connect nearby points to create a triangulated mesh.
  unique.forEach((p,i)=>{let nearest=unique.map((q,j)=>({j,d:Math.hypot(q.x-p.x,q.y-p.y)})).filter(o=>o.j!==i&&o.d<31).sort((a,b)=>a.d-b.d).slice(0,3);nearest.forEach(o=>{if(o.j>i){const q=unique[o.j],path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',`M${p.x},${p.y} L${q.x},${q.y}`);path.setAttribute('opacity',String(Math.max(.12,.48-o.d/80)));linesGroup.append(path)}})});
  let target={x:0,y:0}, current={x:0,y:0};
  function moveEyes(e){const r=face.getBoundingClientRect();const nx=((e.clientX-r.left)/r.width-.5)*2;const ny=((e.clientY-r.top)/r.height-.5)*2;target={x:Math.max(-1,Math.min(1,nx)),y:Math.max(-1,Math.min(1,ny))}}
  const stage=$('#faceStage');stage.addEventListener('pointermove',moveEyes);stage.addEventListener('pointerleave',()=>target={x:0,y:0});
  function animateEyes(){current.x+=(target.x-current.x)*.09;current.y+=(target.y-current.y)*.09;const dx=current.x*8,dy=current.y*5;['leftEye','rightEye'].forEach(id=>{$('#'+id).setAttribute('transform',`translate(${dx} ${dy})`)});if(!reduced)requestAnimationFrame(animateEyes)}animateEyes();
  // Cursor ambient light.
  const glow=$('.cursor-glow');window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true});

  const projects={
    mrgfus:{num:'01',category:'MEDICAL IMAGING · NEUROENGINEERING',title:'MRgFUS Thalamotomy',description:'Análisis de imagen posoperatorio de tres pacientes con temblor esencial tratados mediante ultrasonidos focalizados guiados por resonancia magnética. El objetivo fue estudiar la evolución de las lesiones y su relación con la mejoría clínica.',blocks:[
      {title:'PROJECT OVERVIEW',text:'Preprocesamiento de RM T1 y T2 (alineación AC-PC, normalización a MNI con SPM12 y corregistro), segmentación manual de lesiones en ITK-SNAP y análisis de volumen y solape con el VIM mediante los atlas Morel y DISTAL. También se compararon los resultados con la evolución clínica en la escala CRST.'},
      {title:'KEY FINDINGS',text:'En el lado tratado, el temblor (CRST A+B) mejoró una media del 80 % (rango 60–92 %). Las lesiones pasaron de 128–496 mm³ en el momento del tratamiento a 11–34 mm³ en el seguimiento. Con solo tres pacientes, los resultados se interpretan como observaciones descriptivas.'}],
      images:[['mrgfus-pipeline.png','Flujo de procesado de imagen y flujo clínico.'],['mrgfus-mejora-6-meses.png','Mejora clínica relativa a los seis meses.'],['mrgfus-evolucion-crst.png','Evolución de CRST A+B en el lado tratado.'],['mrgfus-solape-vim.jpg','Solape entre la lesión y el VIM del atlas.']],tags:['MATLAB','SPM12','ITK-SNAP','MRIcron']},
    eye:{num:'02',category:'COMPUTER VISION · ACCESSIBILITY',title:'Eye Tracker',description:'Control del ordenador sin manos utilizando una webcam. El cursor sigue la mirada, el doble parpadeo funciona como clic izquierdo, el parpadeo largo como clic derecho y la inclinación de la cabeza permite cambiar el volumen.',blocks:[{title:'HOW IT WORKS',text:'El sistema utiliza MediaPipe para detectar landmarks faciales e iris, estima la dirección de la mirada y aplica filtrado para reducir el movimiento involuntario. También incorpora calibración, detección de postura y un sistema de atracción del cursor hacia botones y enlaces.'},{title:'CURRENT PERFORMANCE',text:'Con una webcam convencional y buena iluminación, el error medio observado es de aproximadamente 100 px, frente a unos 30 px en dispositivos dedicados. El objetivo actual es reducir el ruido sin depender de cámaras infrarrojas.'}],images:[],tags:['PYTHON','MEDIAPIPE','OPENCV','UI AUTOMATION'],links:[['GitHub repository','https://github.com/pablo-toca/Eye-Tracker']]},
    biotech:{num:'03',category:'WEB DEVELOPMENT · BIOTECHNOLOGY',title:'Deusto BioTech Lab',description:'Diseño y desarrollo de la web del laboratorio de biotecnología de la Universidad de Deusto, con el objetivo de presentar sus líneas de investigación, recursos y equipamiento.',blocks:[{title:'SCOPE',text:'La web reúne áreas como análisis de señales biomédicas, neuroingeniería, rehabilitación y captura de movimiento, además de información sobre el equipamiento disponible en el laboratorio.'}],images:[],tags:['WORDPRESS','WEB DESIGN','BIOMEDICAL ENGINEERING'],links:[['Visit laboratory website','https://biotech.deusto.es/']]},
    pedal:{num:'04',category:'ANALOG ELECTRONICS · PROTOTYPING',title:'Guitar Distortion Pedal',description:'Diseño y montaje de un pedal de distorsión analógico para guitarra eléctrica. El circuito combina dos etapas de ganancia con amplificadores operacionales, clipping asimétrico y controles de tono y volumen.',blocks:[{title:'CIRCUIT DESIGN',text:'Dos etapas de ganancia con amplificadores operacionales, recorte asimétrico mediante diodos y LEDs, control de tono y volumen y un buffer de salida con JFET. El circuito se simuló en PSpice y se validó módulo a módulo en protoboard con generador de funciones y osciloscopio.'},{title:'WHAT I LEARNED',text:'La versión soldada en placa perforada no llegó a funcionar. Diagnosticar problemas reales como puentes de soldadura no deseados y tolerancias de componentes fue una parte importante del aprendizaje.'}],images:[['pedal-osciloscopio.jpg','Señal de entrada y salida distorsionada en el osciloscopio.'],['pedal-placa.jpg','Circuito montado sobre placa perforada.']],videos:[['pedal-video-4914.mp4','Prueba del circuito en protoboard.','pedal-video-4914-poster.jpg'],['pedal-video-4915.mp4','Otra prueba del circuito.','pedal-video-4915-poster.jpg']],tags:['PSPICE','LM358','JFET','ANALOG CIRCUITS'],links:[['Read project report (PDF)','memoria-pedal-distorsion.pdf']]}
  };
  const overlay=$('#projectOverlay'),content=$('#panelContent');let active='mrgfus';let lang='es';
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function renderProject(key){const p=projects[key];active=key;$('#panelNumber').textContent=p.num;$('#panelCount').textContent=p.num+' / 04';$('#panelCategory').textContent=p.category;$('#panelTitle').textContent=p.title;$('#panelDescription').textContent=p.description;let html='';p.blocks.forEach(b=>html+=`<section class="detail-block"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></section>`);
    if(p.images?.length){html+='<section class="detail-block"><h3>PROJECT IMAGES / FIGURES</h3><div class="detail-gallery">';p.images.forEach(([src,cap])=>html+=`<figure><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" onerror="this.closest('figure').style.display='none'"><figcaption>${esc(cap)}</figcaption></figure>`);html+='</div></section>'}
    if(p.videos?.length){html+='<section class="detail-block"><h3>VIDEOS / PROTOTYPE TESTS</h3><div class="detail-gallery">';p.videos.forEach(([src,cap,poster])=>html+=`<figure><video controls playsinline preload="metadata" poster="${esc(poster)}"><source src="${esc(src)}" type="video/mp4"></video><figcaption>${esc(cap)}</figcaption></figure>`);html+='</div></section>'}
    if(p.tags?.length)html+=`<section class="detail-block"><h3>TOOLS & TECHNOLOGIES</h3><div class="detail-tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div></section>`;
    if(p.links?.length)html+=`<section class="detail-block"><h3>EXTERNAL RESOURCES</h3><div class="detail-links">${p.links.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join('')}</div></section>`;
    if(key==='eye')html+='<div class="empty-note">Las capturas y vídeos de demostración del Eye Tracker todavía no están incluidos en los archivos actuales del portfolio. Puedes añadirlos más adelante y aparecerán aquí.</div>';
    content.innerHTML=html;overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');document.body.classList.add('locked');$('#closePanel').focus();
  }
  function closeProject(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('locked');content.querySelectorAll('video').forEach(v=>v.pause())}
  $$('[data-open]').forEach(el=>el.addEventListener('click',()=>renderProject(el.dataset.open)));$('#closePanel').addEventListener('click',closeProject);$$('[data-close]').forEach(el=>el.addEventListener('click',closeProject));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))closeProject()});$('#nextProject').addEventListener('click',()=>{const keys=Object.keys(projects),i=keys.indexOf(active);renderProject(keys[(i+1)%keys.length])});
  // Language switch keeps the layout and project media untouched.
  const langBtn=$('#language');function setLang(next){lang=next;document.documentElement.lang=next;$$('[data-es][data-en]').forEach(el=>el.textContent=el.dataset[next]);langBtn.textContent=next==='es'?'EN':'ES';}langBtn.addEventListener('click',()=>setLang(lang==='es'?'en':'es'));
})();
