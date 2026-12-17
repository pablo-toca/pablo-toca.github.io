(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const projects = {
    mrgfus: {
      num:'01', category:'MEDICAL IMAGING · NEUROENGINEERING', title:'MRgFUS Thalamotomy',
      description:'Análisis de imagen posoperatorio de tres pacientes con temblor esencial tratados mediante ultrasonidos focalizados guiados por resonancia magnética. El objetivo fue estudiar la evolución de las lesiones y su relación con la mejoría clínica.',
      blocks:[
        {title:'PROJECT OVERVIEW',text:'Preprocesamiento de RM T1 y T2 (alineación AC-PC, normalización a MNI con SPM12 y corregistro), segmentación manual de lesiones en ITK-SNAP y análisis de volumen y solape con el VIM mediante los atlas Morel y DISTAL. También se compararon los resultados con la evolución clínica en la escala CRST.'},
        {title:'KEY FINDINGS',text:'En el lado tratado, el temblor (CRST A+B) mejoró una media del 80 % (rango 60–92 %). Las lesiones pasaron de 128–496 mm³ en el momento del tratamiento a 11–34 mm³ en el seguimiento. Con solo tres pacientes, los resultados se interpretan como observaciones descriptivas.'}
      ],
      images:[
        ['mrgfus-pipeline.png','Flujo de procesado de imagen y flujo clínico.'],
        ['mrgfus-mejora-6-meses.png','Mejora clínica relativa a los seis meses.'],
        ['mrgfus-evolucion-crst.png','Evolución de CRST A+B en el lado tratado.'],
        ['mrgfus-solape-vim.jpg','Solape entre la lesión y el VIM del atlas.']
      ],
      tags:['MATLAB','SPM12','ITK-SNAP','MRIcron']
    },
    eye: {
      num:'02', category:'COMPUTER VISION · ACCESSIBILITY', title:'Eye Tracker',
      description:'Control del ordenador sin manos utilizando una webcam. El cursor sigue la mirada, el doble parpadeo funciona como clic izquierdo, el parpadeo largo como clic derecho y la inclinación de la cabeza permite cambiar el volumen.',
      blocks:[
        {title:'HOW IT WORKS',text:'El sistema utiliza MediaPipe para detectar landmarks faciales e iris, estima la dirección de la mirada y aplica filtrado para reducir el movimiento involuntario. También incorpora calibración, detección de postura y un sistema de atracción del cursor hacia botones y enlaces.'},
        {title:'CURRENT PERFORMANCE',text:'Con una webcam convencional y buena iluminación, el error medio observado es de aproximadamente 100 px, frente a unos 30 px en dispositivos dedicados. El objetivo actual es reducir el ruido sin depender de cámaras infrarrojas.'}
      ],
      images:[], tags:['PYTHON','MEDIAPIPE','OPENCV','UI AUTOMATION'],
      links:[['GitHub repository','https://github.com/pablo-toca/Eye-Tracker']]
    },
    biotech: {
      num:'03', category:'WEB DEVELOPMENT · BIOTECHNOLOGY', title:'Deusto BioTech Lab',
      description:'Diseño y desarrollo de la web del laboratorio de biotecnología de la Universidad de Deusto, con el objetivo de presentar sus líneas de investigación, recursos y equipamiento.',
      blocks:[{title:'SCOPE',text:'La web reúne áreas como análisis de señales biomédicas, neuroingeniería, rehabilitación y captura de movimiento, además de información sobre el equipamiento disponible en el laboratorio.'}],
      images:[], tags:['WORDPRESS','WEB DESIGN','BIOMEDICAL ENGINEERING'],
      links:[['Visit laboratory website','https://biotech.deusto.es/']]
    },
    pedal: {
      num:'04', category:'ANALOG ELECTRONICS · PROTOTYPING', title:'Guitar Distortion Pedal',
      description:'Diseño y montaje de un pedal de distorsión analógico para guitarra eléctrica. El circuito combina dos etapas de ganancia con amplificadores operacionales, clipping asimétrico y controles de tono y volumen.',
      blocks:[
        {title:'CIRCUIT DESIGN',text:'Dos etapas de ganancia con amplificadores operacionales, recorte asimétrico mediante diodos y LEDs, control de tono y volumen y un buffer de salida con JFET. El circuito se simuló en PSpice y se validó módulo a módulo en protoboard con generador de funciones y osciloscopio.'},
        {title:'WHAT I LEARNED',text:'La versión soldada en placa perforada no llegó a funcionar. Diagnosticar problemas reales como puentes de soldadura no deseados y tolerancias de componentes fue una parte importante del aprendizaje.'}
      ],
      images:[
        ['pedal-osciloscopio.jpg','Señal de entrada y salida distorsionada en el osciloscopio.'],
        ['pedal-placa.jpg','Circuito montado sobre placa perforada.']
      ],
      videos:[
        ['pedal-video-4914.mp4','Prueba del circuito en protoboard.','pedal-video-4914-poster.jpg'],
        ['pedal-video-4915.mp4','Otra prueba del circuito.','pedal-video-4915-poster.jpg']
      ],
      tags:['PSPICE','LM358','JFET','ANALOG CIRCUITS'],
      links:[['Read project report (PDF)','memoria-pedal-distorsion.pdf']]
    }
  };

  const overlay = $('#projectOverlay');
  const panelContent = $('#panelContent');
  const panelScroll = $('.panel-scroll');
  let activeProject = 'mrgfus';
  let lastFocused = null;
  let language = 'es';

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);

  function renderProject(key) {
    const project = projects[key];
    if (!project || !overlay) return;
    activeProject = key;
    lastFocused = document.activeElement;
    $('#panelNumber').textContent = project.num;
    $('#panelCount').textContent = `${project.num} / 04`;
    $('#panelCategory').textContent = project.category;
    $('#panelTitle').textContent = project.title;
    $('#panelDescription').textContent = project.description;

    let html = project.blocks.map(block =>
      `<section class="detail-block"><h3>${escapeHTML(block.title)}</h3><p>${escapeHTML(block.text)}</p></section>`
    ).join('');

    if (project.images?.length) {
      html += `<section class="detail-block"><h3>PROJECT IMAGES / FIGURES</h3><div class="detail-gallery">${
        project.images.map(([src, caption]) =>
          `<figure><img src="${escapeHTML(src)}" alt="${escapeHTML(caption)}" loading="lazy"><figcaption>${escapeHTML(caption)}</figcaption></figure>`
        ).join('')
      }</div></section>`;
    }
    if (project.videos?.length) {
      html += `<section class="detail-block"><h3>VIDEOS / PROTOTYPE TESTS</h3><div class="detail-gallery">${
        project.videos.map(([src, caption, poster]) =>
          `<figure><video controls playsinline preload="metadata" poster="${escapeHTML(poster)}"><source src="${escapeHTML(src)}" type="video/mp4"></video><figcaption>${escapeHTML(caption)}</figcaption></figure>`
        ).join('')
      }</div></section>`;
    }
    if (project.tags?.length) {
      html += `<section class="detail-block"><h3>TOOLS & TECHNOLOGIES</h3><div class="detail-tags">${
        project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join('')
      }</div></section>`;
    }
    if (project.links?.length) {
      html += `<section class="detail-block"><h3>EXTERNAL RESOURCES</h3><div class="detail-links">${
        project.links.map(([label, url]) =>
          `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${escapeHTML(label)} ↗</a>`
        ).join('')
      }</div></section>`;
    }
    if (key === 'eye') {
      html += `<div class="empty-note">Las capturas y vídeos de demostración del Eye Tracker todavía no están incluidos en los archivos actuales del portfolio.</div>`;
    }

    panelContent.innerHTML = html;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    if (panelScroll) panelScroll.scrollTop = 0;
    $('#closePanel')?.focus();
  }

  function closeProject() {
    if (!overlay?.classList.contains('open')) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    panelContent?.querySelectorAll('video').forEach(video => video.pause());
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-open]').forEach(button => {
    button.addEventListener('click', () => renderProject(button.dataset.open));
  });
  $('#closePanel')?.addEventListener('click', closeProject);
  $$('[data-close]').forEach(element => element.addEventListener('click', closeProject));
  $('#nextProject')?.addEventListener('click', () => {
    const keys = Object.keys(projects);
    const index = keys.indexOf(activeProject);
    renderProject(keys[(index + 1) % keys.length]);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeProject();
      closeLightbox();
      closeMenu();
    }
  });

  // Mobile navigation
  const menuToggle = $('#menuToggle');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }
  menuToggle?.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));

  // Preserve inline emphasis in translated headings.
  const languageButton = $('#language');
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    $$('[data-es][data-en]').forEach(element => {
      element.innerHTML = element.dataset[next];
    });
    if (languageButton) languageButton.innerHTML = `${next === 'es' ? 'EN' : 'ES'} <span>↗</span>`;
  }
  languageButton?.addEventListener('click', () => setLanguage(language === 'es' ? 'en' : 'es'));

  // Project image lightbox
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  function closeLightbox() {
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden', 'true');
  }
  panelContent?.addEventListener('click', event => {
    const image = event.target.closest('.detail-gallery img');
    if (!image || !lightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
  $('#lightboxClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });

  // Decorative eye-landmark mesh in the Eye Tracker project artwork.
  const dots = $('#cardMeshDots');
  const lines = $('#cardMeshLines');
  const eyeArt = $('.eye-demo');
  if (dots && lines) {
    const pts = [];
    for (let y = 35; y <= 190; y += 17) {
      for (let x = 35; x <= 325; x += 17) {
        const nx = (x - 180) / 150, ny = (y - 112) / 92;
        if (nx * nx + ny * ny < 1) pts.push({x, y});
      }
    }
    pts.forEach((point, index) => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', point.x);
      circle.setAttribute('cy', point.y);
      circle.setAttribute('r', index % 5 === 0 ? '2.1' : '1.35');
      dots.append(circle);
      pts.slice(index + 1).forEach(other => {
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 25) {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          line.setAttribute('d', `M${point.x},${point.y} L${other.x},${other.y}`);
          lines.append(line);
        }
      });
    });
  }
  if (eyeArt) {
    eyeArt.addEventListener('pointermove', event => {
      const rect = eyeArt.getBoundingClientRect();
      const dx = ((event.clientX - rect.left) / rect.width - .5) * 9;
      const dy = ((event.clientY - rect.top) / rect.height - .5) * 6;
      ['pupilLeft', 'pupilRight'].forEach(id => {
        const pupil = $('#' + id);
        pupil?.setAttribute('transform', `translate(${dx} ${dy})`);
      });
    });
    eyeArt.addEventListener('pointerleave', () => {
      ['pupilLeft', 'pupilRight'].forEach(id => $('#' + id)?.removeAttribute('transform'));
    });
  }
})();