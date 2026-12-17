(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const uiText = {
    es: {
      imagesHeading: 'IMÁGENES Y FIGURAS DEL PROYECTO',
      videosHeading: 'VÍDEOS / PRUEBAS DEL PROTOTIPO',
      toolsHeading: 'HERRAMIENTAS Y TECNOLOGÍAS',
      linksHeading: 'RECURSOS EXTERNOS',
      langAria: 'Cambiar idioma a inglés'
    },
    en: {
      imagesHeading: 'PROJECT IMAGES / FIGURES',
      videosHeading: 'VIDEOS / PROTOTYPE TESTS',
      toolsHeading: 'TOOLS & TECHNOLOGIES',
      linksHeading: 'EXTERNAL RESOURCES',
      langAria: 'Switch language to Spanish'
    }
  };

  const projects = {
    mrgfus: {
      num: '01',
      title: 'MRgFUS Thalamotomy',
      tags: ['MATLAB', 'SPM12', 'ITK-SNAP', 'MRIcron'],
      es: {
        category: 'IMAGEN MÉDICA · NEUROINGENIERÍA',
        description: 'Análisis de imagen posoperatorio de tres pacientes con temblor esencial tratados mediante ultrasonidos focalizados guiados por resonancia magnética. El objetivo fue estudiar la evolución de las lesiones y su relación con la mejoría clínica.',
        blocks: [
          {
            title: 'RESUMEN DEL PROYECTO',
            text: 'Preprocesamiento de RM T1 y T2 (alineación AC-PC, normalización a MNI con SPM12 y corregistro), segmentación manual de lesiones en ITK-SNAP y análisis de volumen y solape con el VIM mediante los atlas Morel y DISTAL. También se compararon los resultados con la evolución clínica en la escala CRST.'
          },
          {
            title: 'PRINCIPALES HALLAZGOS',
            text: 'En el lado tratado, el temblor (CRST A+B) mejoró una media del 80 % (rango 60–92 %). Las lesiones pasaron de 128–496 mm³ en el momento del tratamiento a 11–34 mm³ en el seguimiento. Con solo tres pacientes, los resultados se interpretan como observaciones descriptivas.'
          }
        ],
        images: [
          ['mrgfus-pipeline.png', 'Flujo de procesado de imagen y flujo clínico.'],
          ['mrgfus-mejora-6-meses.png', 'Mejora clínica relativa a los seis meses.'],
          ['mrgfus-evolucion-crst.png', 'Evolución de CRST A+B en el lado tratado.'],
          ['mrgfus-solape-vim.jpg', 'Solape entre la lesión y el VIM del atlas.']
        ]
      },
      en: {
        category: 'MEDICAL IMAGING · NEUROENGINEERING',
        description: 'Post-operative imaging analysis of three essential tremor patients treated with magnetic resonance-guided focused ultrasound. The goal was to study lesion evolution and its relationship with clinical improvement.',
        blocks: [
          {
            title: 'PROJECT OVERVIEW',
            text: 'Preprocessing of T1 and T2 MRI scans (AC-PC alignment, MNI normalization with SPM12 and coregistration), manual lesion segmentation in ITK-SNAP, and volume and overlap analysis with the VIM using the Morel and DISTAL atlases. Results were also compared against clinical progression on the CRST scale.'
          },
          {
            title: 'KEY FINDINGS',
            text: 'On the treated side, tremor (CRST A+B) improved by an average of 80% (range 60–92%). Lesions shrank from 128–496 mm³ at treatment time to 11–34 mm³ at follow-up. With only three patients, results are interpreted as descriptive observations.'
          }
        ],
        images: [
          ['mrgfus-pipeline.png', 'Image processing and clinical workflow pipeline.'],
          ['mrgfus-mejora-6-meses.png', 'Relative clinical improvement at six months.'],
          ['mrgfus-evolucion-crst.png', 'CRST A+B progression on the treated side.'],
          ['mrgfus-solape-vim.jpg', 'Overlap between the lesion and the atlas VIM.']
        ]
      }
    },
    eye: {
      num: '02',
      title: 'Eye Tracker',
      tags: ['PYTHON', 'MEDIAPIPE', 'OPENCV', 'UI AUTOMATION'],
      es: {
        category: 'VISIÓN POR COMPUTADOR · ACCESIBILIDAD',
        description: 'Control del ordenador sin manos utilizando una webcam. El cursor sigue la mirada, el doble parpadeo funciona como clic izquierdo, el parpadeo largo como clic derecho y la inclinación de la cabeza permite cambiar el volumen.',
        blocks: [
          {
            title: 'CÓMO FUNCIONA',
            text: 'El sistema utiliza MediaPipe para detectar landmarks faciales e iris, estima la dirección de la mirada y aplica filtrado para reducir el movimiento involuntario. También incorpora calibración, detección de postura y un sistema de atracción del cursor hacia botones y enlaces.'
          },
          {
            title: 'RENDIMIENTO ACTUAL',
            text: 'Con una webcam convencional y buena iluminación, el error medio observado es de aproximadamente 100 px, frente a unos 30 px en dispositivos dedicados. El objetivo actual es reducir el ruido sin depender de cámaras infrarrojas.'
          }
        ],
        images: [],
        links: [['Repositorio en GitHub', 'https://github.com/pablo-toca/Eye-Tracker']],
        note: 'Las capturas y vídeos de demostración del Eye Tracker todavía no están incluidos en los archivos actuales del portfolio.'
      },
      en: {
        category: 'COMPUTER VISION · ACCESSIBILITY',
        description: 'Hands-free computer control using a standard webcam. The cursor follows gaze, a double blink triggers left click, a long blink triggers right click, and head tilt adjusts system volume.',
        blocks: [
          {
            title: 'HOW IT WORKS',
            text: 'The system uses MediaPipe to detect facial and iris landmarks, estimates gaze direction, and applies filtering to reduce involuntary jitter. It also includes calibration, head-pose detection, and cursor snapping toward buttons and links.'
          },
          {
            title: 'CURRENT PERFORMANCE',
            text: 'With a standard webcam and good lighting, the observed average error is around 100 px, compared to roughly 30 px on dedicated hardware. The current goal is to cut down noise without relying on infrared cameras.'
          }
        ],
        images: [],
        links: [['GitHub repository', 'https://github.com/pablo-toca/Eye-Tracker']],
        note: 'Screenshots and demo videos for the Eye Tracker are not yet included in the current portfolio files.'
      }
    },
    biotech: {
      num: '03',
      title: 'Deusto BioTech Lab',
      tags: ['WORDPRESS', 'WEB DESIGN', 'BIOMEDICAL ENGINEERING'],
      es: {
        category: 'DESARROLLO WEB · BIOTECNOLOGÍA',
        description: 'Diseño y desarrollo de la web del laboratorio de biotecnología de la Universidad de Deusto, con el objetivo de presentar sus líneas de investigación, recursos y equipamiento.',
        blocks: [
          {
            title: 'ALCANCE',
            text: 'La web reúne áreas como análisis de señales biomédicas, neuroingeniería, rehabilitación y captura de movimiento, además de información sobre el equipamiento disponible en el laboratorio.'
          }
        ],
        images: [],
        links: [['Visitar la web del laboratorio', 'https://biotech.deusto.es/']]
      },
      en: {
        category: 'WEB DEVELOPMENT · BIOTECHNOLOGY',
        description: 'Design and development of the University of Deusto biotechnology laboratory website to showcase its research lines, resources and equipment.',
        blocks: [
          {
            title: 'SCOPE',
            text: 'The website brings together areas such as biomedical signal analysis, neuroengineering, rehabilitation and motion capture, along with details on the equipment available in the lab.'
          }
        ],
        images: [],
        links: [['Visit laboratory website', 'https://biotech.deusto.es/']]
      }
    },
    pedal: {
      num: '04',
      title: 'Guitar Distortion Pedal',
      tags: ['PSPICE', 'LM358', 'JFET', 'ANALOG CIRCUITS'],
      es: {
        category: 'ELECTRÓNICA ANALÓGICA · PROTOTIPADO',
        description: 'Diseño y montaje de un pedal de distorsión analógico para guitarra eléctrica. El circuito combina dos etapas de ganancia con amplificadores operacionales, clipping asimétrico y controles de tono y volumen.',
        blocks: [
          {
            title: 'DISEÑO DEL CIRCUITO',
            text: 'Dos etapas de ganancia con amplificadores operacionales, recorte asimétrico mediante diodos y LEDs, control de tono y volumen y un buffer de salida con JFET. El circuito se simuló en PSpice y se validó módulo a módulo en protoboard con generador de funciones y osciloscopio.'
          },
          {
            title: 'QUÉ APRENDÍ',
            text: 'La versión soldada en placa perforada no llegó a funcionar. Diagnosticar problemas reales como puentes de soldadura no deseados y tolerancias de componentes fue una parte importante del aprendizaje.'
          }
        ],
        images: [
          ['pedal-osciloscopio.jpg', 'Señal de entrada y salida distorsionada en el osciloscopio.'],
          ['pedal-placa.jpg', 'Circuito montado sobre placa perforada.']
        ],
        videos: [
          ['pedal-video-4914.mp4', 'Prueba del circuito en protoboard.', 'pedal-video-4914-poster.jpg'],
          ['pedal-video-4915.mp4', 'Otra prueba del circuito.', 'pedal-video-4915-poster.jpg']
        ],
        links: [['Leer memoria del proyecto (PDF)', 'memoria-pedal-distorsion.pdf']]
      },
      en: {
        category: 'ANALOG ELECTRONICS · PROTOTYPING',
        description: 'Design and build of an analog distortion pedal for electric guitar. The circuit combines two op-amp gain stages, asymmetric clipping, and tone and volume controls.',
        blocks: [
          {
            title: 'CIRCUIT DESIGN',
            text: 'Two op-amp gain stages, asymmetric diode/LED clipping, tone and volume controls, and a JFET output buffer. The circuit was simulated in PSpice and validated stage by stage on a breadboard using a function generator and oscilloscope.'
          },
          {
            title: 'WHAT I LEARNED',
            text: 'The soldered perfboard version did not end up working. Diagnosing real-world issues such as unintended solder bridges and component tolerances was a key part of the learning process.'
          }
        ],
        images: [
          ['pedal-osciloscopio.jpg', 'Input and distorted output signal on the oscilloscope.'],
          ['pedal-placa.jpg', 'Circuit assembled on a perfboard.']
        ],
        videos: [
          ['pedal-video-4914.mp4', 'Circuit test on the breadboard.', 'pedal-video-4914-poster.jpg'],
          ['pedal-video-4915.mp4', 'Additional circuit test.', 'pedal-video-4915-poster.jpg']
        ],
        links: [['Read project report (PDF)', 'memoria-pedal-distorsion.pdf']]
      }
    }
  };

  const overlay = $('#projectOverlay');
  const panelContent = $('#panelContent');
  const panelScroll = $('.panel-scroll');
  let activeProject = 'mrgfus';
  let lastFocused = null;
  let language = 'es';

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function renderProject(key) {
    const project = projects[key];
    if (!project || !overlay) return;
    const content = project[language];
    const labels = uiText[language];
    const wasOpen = overlay.classList.contains('open');

    activeProject = key;
    if (!wasOpen) lastFocused = document.activeElement;

    $('#panelNumber').textContent = project.num;
    $('#panelCount').textContent = `${project.num} / 04`;
    $('#panelCategory').textContent = content.category;
    $('#panelTitle').textContent = project.title;
    $('#panelDescription').textContent = content.description;

    let html = content.blocks.map(block =>
      `<section class="detail-block"><h3>${escapeHTML(block.title)}</h3><p>${escapeHTML(block.text)}</p></section>`
    ).join('');

    if (content.images?.length) {
      html += `<section class="detail-block"><h3>${escapeHTML(labels.imagesHeading)}</h3><div class="detail-gallery">${
        content.images.map(([src, caption]) =>
          `<figure><img src="${escapeHTML(src)}" alt="${escapeHTML(caption)}" loading="lazy" tabindex="0" role="button"><figcaption>${escapeHTML(caption)}</figcaption></figure>`
        ).join('')
      }</div></section>`;
    }
    if (content.videos?.length) {
      html += `<section class="detail-block"><h3>${escapeHTML(labels.videosHeading)}</h3><div class="detail-gallery">${
        content.videos.map(([src, caption, poster]) =>
          `<figure><video controls playsinline preload="metadata" poster="${escapeHTML(poster)}"><source src="${escapeHTML(src)}" type="video/mp4"></video><figcaption>${escapeHTML(caption)}</figcaption></figure>`
        ).join('')
      }</div></section>`;
    }
    if (project.tags?.length) {
      html += `<section class="detail-block"><h3>${escapeHTML(labels.toolsHeading)}</h3><div class="detail-tags">${
        project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join('')
      }</div></section>`;
    }
    if (content.links?.length) {
      html += `<section class="detail-block"><h3>${escapeHTML(labels.linksHeading)}</h3><div class="detail-links">${
        content.links.map(([label, url]) =>
          `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${escapeHTML(label)} ↗</a>`
        ).join('')
      }</div></section>`;
    }
    if (content.note) {
      html += `<div class="empty-note">${escapeHTML(content.note)}</div>`;
    }

    panelContent.innerHTML = html;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    if (panelScroll) panelScroll.scrollTop = 0;
    if (!wasOpen) $('#closePanel')?.focus();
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

  // Full ES/EN language switcher (preserves inline emphasis and refreshes open modal)
  const languageButton = $('#language');
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    $$('[data-es][data-en]').forEach(element => {
      element.innerHTML = element.dataset[next];
    });
    if (languageButton) {
      languageButton.innerHTML = `${next === 'es' ? 'EN' : 'ES'} <span>↗</span>`;
      languageButton.setAttribute('aria-label', uiText[next].langAria);
    }
    if (overlay?.classList.contains('open')) {
      renderProject(activeProject);
    }
  }
  languageButton?.addEventListener('click', () => setLanguage(language === 'es' ? 'en' : 'es'));

  // Project image lightbox (click + keyboard support)
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  function openLightbox(image) {
    if (!image || !lightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    $('#lightboxClose')?.focus();
  }
  function closeLightbox() {
    if (!lightbox?.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImage) {
      lightboxImage.src = '';
      lightboxImage.alt = '';
    }
  }
  panelContent?.addEventListener('click', event => {
    const image = event.target.closest('.detail-gallery img');
    if (image) openLightbox(image);
  });
  panelContent?.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const image = event.target.closest('.detail-gallery img');
    if (image) {
      event.preventDefault();
      openLightbox(image);
    }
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
        if (nx * nx + ny * ny < 1) pts.push({ x, y });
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
      const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
      const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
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
