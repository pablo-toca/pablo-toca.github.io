(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const uiText = {
    es: {
      imagesHeading: 'IMÁGENES Y FIGURAS DEL PROYECTO',
      videosHeading: 'VÍDEOS / PRUEBAS DEL PROTOTIPO',
      toolsHeading: 'HERRAMIENTAS Y TECNOLOGÍAS',
      linksHeading: 'RECURSOS EXTERNOS',
      langAria: 'Cambiar idioma a inglés',
      menuAria: 'Abrir menú',
      closeImageAria: 'Cerrar imagen',
      copiedText: 'Copiado ✓',
      copyText: 'Copiar email'
    },
    en: {
      imagesHeading: 'PROJECT IMAGES / FIGURES',
      videosHeading: 'VIDEOS / PROTOTYPE TESTS',
      toolsHeading: 'TOOLS & TECHNOLOGIES',
      linksHeading: 'EXTERNAL RESOURCES',
      langAria: 'Switch language to Spanish',
      menuAria: 'Open menu',
      closeImageAria: 'Close image',
      copiedText: 'Copied ✓',
      copyText: 'Copy email'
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
        metrics: [
          ['80 %', 'MEJORA MEDIA CRST A+B'],
          ['60–92 %', 'RANGO DE MEJORÍA'],
          ['11–34 mm³', 'VOLUMEN EN SEGUIMIENTO (ANTES 128–496 mm³)']
        ],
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
        metrics: [
          ['80%', 'MEAN CRST A+B IMPROVEMENT'],
          ['60–92%', 'IMPROVEMENT RANGE'],
          ['11–34 mm³', 'FOLLOW-UP VOLUME (FROM 128–496 mm³)']
        ],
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
      inProgress: true,
      title: 'Eye Tracker',
      tags: ['PYTHON', 'MEDIAPIPE', 'OPENCV', 'UI AUTOMATION'],
      es: {
        category: 'VISIÓN POR COMPUTADOR · ACCESIBILIDAD',
        description: 'Control del ordenador sin manos utilizando una webcam. El cursor sigue la mirada, el doble parpadeo funciona como clic izquierdo, el parpadeo largo como clic derecho y la inclinación de la cabeza permite cambiar el volumen.',
        blocks: [
          {
            title: 'CÓMO FUNCIONA',
            text: 'Captura vídeo a 1280×720 @ 30 fps y usa MediaPipe Face Landmarker (478 landmarks + blendshapes) para extraer gaze, pose de la cabeza, nariz y un recorte ocular de 40×20. El mapeo a pantalla combina un modelo geométrico (quadratic ridge) con apariencia del ojo (PCA), corrección de escala/offset y postura, filtro One Euro + fijación para estabilizar el cursor y un sistema de imán (UI Automation) hacia el botón más cercano.'
          },
          {
            title: 'CALIBRACIÓN Y PRIVACIDAD',
            text: 'Incluye atajos de teclado para calibración completa (C, 55 s), recentrado rápido (R, 2 s), reanclaje de 5 puntos (V, 10 s) y test de precisión de 9 puntos (T). Todo se procesa en memoria: no se guardan ni envían imágenes.'
          },
          {
            title: 'RENDIMIENTO ACTUAL',
            text: 'Con una webcam convencional y buena iluminación, el error medio observado es de aproximadamente 100 px, frente a unos 30 px en dispositivos dedicados. El objetivo actual es reducir el ruido sin depender de cámaras infrarrojas.'
          }
        ],
        images: [
          ['architecture.png', 'Arquitectura del sistema Eye Tracker: desde la webcam hasta el control del cursor y la calibración.']
        ],
        links: [['Repositorio en GitHub', 'https://github.com/pablo-toca/Eye-Tracker']]
      },
      en: {
        category: 'COMPUTER VISION · ACCESSIBILITY',
        description: 'Hands-free computer control using a standard webcam. The cursor follows gaze, a double blink triggers left click, a long blink triggers right click, and head tilt adjusts system volume.',
        blocks: [
          {
            title: 'HOW IT WORKS',
            text: 'Captures video at 1280×720 @ 30 fps and runs MediaPipe Face Landmarker (478 landmarks + blendshapes) to extract gaze, head pose, nose, and a 40×20 eye crop. Screen mapping combines a geometric model (quadratic ridge) with eye appearance (PCA), scale/offset and posture compensation, One Euro + fixation filtering to steady the cursor, and UI Automation snapping to the nearest button.'
          },
          {
            title: 'CALIBRATION & PRIVACY',
            text: 'Includes keyboard shortcuts for full calibration (C, 55 s), quick recenter (R, 2 s), 5-point quick re-anchor (V, 10 s), and a 9-point accuracy test (T). Everything is processed in memory: no images are saved or sent.'
          },
          {
            title: 'CURRENT PERFORMANCE',
            text: 'With a standard webcam and good lighting, the observed average error is around 100 px, compared to roughly 30 px on dedicated hardware. The current goal is to cut down noise without relying on infrared cameras.'
          }
        ],
        images: [
          ['architecture.png', 'Eye Tracker system architecture: from webcam capture to cursor control and calibration.']
        ],
        links: [['GitHub repository', 'https://github.com/pablo-toca/Eye-Tracker']]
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
        images: [
          ['biotech-web.jpg', 'Portada de la web del Deusto BioTech Lab.']
        ],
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
        images: [
          ['biotech-web.jpg', 'Deusto BioTech Lab website homepage.']
        ],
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
          ['pedal-video-4914.mp4', 'Prueba del circuito en protoboard (sin audio).', 'pedal-video-4914-poster.jpg'],
          ['pedal-video-4915.mp4', 'Otra prueba del circuito (sin audio).', 'pedal-video-4915-poster.jpg']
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
          ['pedal-video-4914.mp4', 'Circuit test on the breadboard (no audio).', 'pedal-video-4914-poster.jpg'],
          ['pedal-video-4915.mp4', 'Additional circuit test (no audio).', 'pedal-video-4915-poster.jpg']
        ],
        links: [['Read project report (PDF)', 'memoria-pedal-distorsion.pdf']]
      }
    },
    jarvis: {
      num: '05',
      inProgress: true,
      title: 'J.A.R.V.I.S. Assistant',
      tags: ['PYTHON', 'OLLAMA', 'TELEGRAM', 'GEMINI', 'PYTEST'],
      es: {
        category: 'ASISTENTE DE VOZ · IA LOCAL',
        description: 'Asistente personal en Python con personalidad dinámica, ojos animados reactivos, modo estudio (repaso espaciado SM-2), monitor de concentración, control del PC, mando remoto por Telegram e IA local con Ollama (gemma3:4b).',
        blocks: [
          {
            title: 'ARQUITECTURA Y FUNCIONES',
            text: 'Diseño modular que combina reconocimiento y síntesis de voz, indexación de aplicaciones y apuntes locales (búsqueda semántica), integración con correo y calendario, y un sistema de plugins seguros. El seguimiento ocular se mantiene en un repositorio independiente.'
          },
          {
            title: 'MODO ESTUDIO Y PRIVACIDAD',
            text: 'Incluye gestión de exámenes y fechas en lenguaje natural, planificación por bloques (Pomodoro), quizzes automáticos, algoritmo SM-2 y pruebas unitarias con pytest. Puede ejecutarse con IA local en Ollama sin depender de internet ni cuotas.'
          }
        ],
        images: [
          ['jarvis-neutral.png', 'Expresión neutral / escuchando con el arranque completo del sistema e IA local activa.'],
          ['jarvis-feliz.png', 'Expresión feliz / atento en modo escucha.']
        ],
        videos: [
          ['jarvis-demo.mp4', 'Demo interactuando por voz y botones con J.A.R.V.I.S. (con audio).', 'jarvis-neutral.png', true]
        ],
        links: [
          ['Repositorio en GitHub', 'https://github.com/pablo-toca/jarvis-assistant'],
          ['Proyecto relacionado: Eye Tracker', 'https://github.com/pablo-toca/Eye-Tracker']
        ]
      },
      en: {
        category: 'VOICE ASSISTANT · LOCAL AI',
        description: 'Personal Python assistant with dynamic personality, reactive animated eyes, study modes (SM-2 spaced repetition), focus monitoring, PC control, Telegram remote access, and local AI powered by Ollama (gemma3:4b).',
        blocks: [
          {
            title: 'ARCHITECTURE & FEATURES',
            text: 'Modular design combining speech recognition and TTS, local app and notes indexing (semantic search), email and calendar integration, and a safe plugin system. The eye-tracking module is maintained in a separate repository.'
          },
          {
            title: 'STUDY MODE & PRIVACY',
            text: 'Includes natural-language exam and deadline tracking, Pomodoro block planning, automated quizzes, SM-2 spaced repetition, and pytest unit tests. Runs locally with Ollama without relying on internet access or API quotas.'
          }
        ],
        images: [
          ['jarvis-neutral.png', 'Neutral / listening expression showing full system startup and active local AI.'],
          ['jarvis-feliz.png', 'Happy / attentive expression in listening mode.']
        ],
        videos: [
          ['jarvis-demo.mp4', 'Live demo interacting with J.A.R.V.I.S. via voice and quick actions (with audio).', 'jarvis-neutral.png', true]
        ],
        links: [
          ['GitHub repository', 'https://github.com/pablo-toca/jarvis-assistant'],
          ['Related project: Eye Tracker', 'https://github.com/pablo-toca/Eye-Tracker']
        ]
      }
    }
  };

  const overlay = $('#projectOverlay');
  const panelContent = $('#panelContent');
  const panelScroll = $('.panel-scroll');
  let activeProject = 'mrgfus';
  let lastFocused = null;
  const LANG_KEY = 'pt-portfolio-lang';
  let savedLang = null;
  try { savedLang = localStorage.getItem(LANG_KEY); } catch {}
  let language = savedLang === 'en' ? 'en' : 'es';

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
    trackEvent(`/project/${key}`, `Open project: ${project.title}`);

    $('#panelNumber').textContent = project.num;
    const total = String(Object.keys(projects).length).padStart(2, '0');
    $('#panelCount').textContent = `${project.num} / ${total}`;
    $('#panelCategory').textContent = content.category;
    const panelStatus = $('#panelStatus');
    if (panelStatus) {
      panelStatus.hidden = !project.inProgress;
      panelStatus.textContent = language === 'es' ? 'EN CURSO' : 'IN PROGRESS';
    }
    $('#panelTitle').textContent = project.title;
    $('#panelDescription').textContent = content.description;

    let html = '';
    if (content.metrics?.length) {
      html += `<div class="detail-metrics">${content.metrics.map(([value, label]) =>
        `<div class="metric-card"><strong>${escapeHTML(value)}</strong><span>${escapeHTML(label)}</span></div>`
      ).join('')}</div>`;
    }
    html += content.blocks.map(block =>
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
        content.videos.map(([src, caption, poster, withAudio = false]) =>
          `<figure><video controls ${withAudio ? '' : 'muted '}playsinline preload="metadata" poster="${escapeHTML(poster)}" data-audio="${withAudio}"><source src="${escapeHTML(src)}" type="video/mp4"></video><figcaption>${escapeHTML(caption)}</figcaption></figure>`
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
    panelContent.querySelectorAll('video').forEach(video => {
      if (video.dataset.audio === 'true') return;
      video.muted = true;
      video.volume = 0;
      video.addEventListener('volumechange', () => {
        if (!video.muted || video.volume !== 0) {
          video.muted = true;
          video.volume = 0;
        }
      });
    });
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    if (panelScroll) panelScroll.scrollTop = 0;
    if (window.location.hash !== `#${key}`) {
      history.replaceState(null, '', `#${key}`);
    }
    if (!wasOpen) $('#closePanel')?.focus();
  }

  function closeProject() {
    if (!overlay?.classList.contains('open')) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    panelContent?.querySelectorAll('video').forEach(video => video.pause());
    if (projects[window.location.hash.slice(1)]) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-open]').forEach(button => {
    button.addEventListener('click', () => renderProject(button.dataset.open));
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      button.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
  $('#closePanel')?.addEventListener('click', closeProject);
  $$('[data-close]').forEach(element => element.addEventListener('click', closeProject));
  $('#prevProject')?.addEventListener('click', () => stepProject(-1));
  $('#nextProject')?.addEventListener('click', () => stepProject(1));

  function stepProject(delta) {
    const keys = Object.keys(projects);
    const index = keys.indexOf(activeProject);
    renderProject(keys[(index + delta + keys.length) % keys.length]);
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeProject();
      closeLightbox();
      closeMenu();
    } else if (lightbox?.classList.contains('open') && lightboxImages.length > 1) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showLightboxAt(lightboxIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showLightboxAt(lightboxIndex - 1);
      }
    } else if (overlay?.classList.contains('open') && !lightbox?.classList.contains('open')) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepProject(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepProject(-1);
      }
    }
  });

  function openProjectFromHash() {
    const key = window.location.hash.slice(1);
    if (projects[key]) renderProject(key);
  }
  window.addEventListener('hashchange', openProjectFromHash);
  openProjectFromHash();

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

  // Full ES/EN language switcher
  const languageButton = $('#language');
  function setLanguage(next) {
    language = next;
    try { localStorage.setItem(LANG_KEY, next); } catch {}
    document.documentElement.lang = next;
    $$('[data-es][data-en]').forEach(element => {
      element.innerHTML = element.dataset[next];
    });
    if (languageButton) {
      languageButton.innerHTML = `${next === 'es' ? 'EN' : 'ES'} <span>↗</span>`;
      languageButton.setAttribute('aria-label', uiText[next].langAria);
    }
    menuToggle?.setAttribute('aria-label', uiText[next].menuAria);
    $('#lightboxClose')?.setAttribute('aria-label', uiText[next].closeImageAria);
    if (typeof updateFilterUI === 'function') updateFilterUI();
    trackEvent(`/lang/${next}`, `Language: ${next}`);
    if (overlay?.classList.contains('open')) {
      renderProject(activeProject);
    }
  }
  languageButton?.addEventListener('click', () => setLanguage(language === 'es' ? 'en' : 'es'));
  if (language === 'en') setLanguage('en');

  // Project image lightbox with caption & prev/next navigation
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');
  let lastLightboxTrigger = null;
  let lightboxImages = [];
  let lightboxIndex = 0;

  function showLightboxAt(index) {
    if (!lightboxImages.length || !lightboxImage) return;
    lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
    const img = lightboxImages[lightboxIndex];
    const fig = img.closest('figure');
    const caption = fig?.querySelector('figcaption')?.textContent || img.alt || '';
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    const single = lightboxImages.length <= 1;
    lightboxPrev?.classList.toggle('hidden', single);
    lightboxNext?.classList.toggle('hidden', single);
  }
  function openLightbox(image) {
    if (!image || !lightbox || !lightboxImage) return;
    lastLightboxTrigger = image;
    lightboxImages = $$('.detail-gallery img', panelContent);
    const startIdx = Math.max(0, lightboxImages.indexOf(image));
    showLightboxAt(startIdx);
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
    if (lightboxCaption) lightboxCaption.textContent = '';
    lightboxImages = [];
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
      lastLightboxTrigger = null;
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
  lightboxPrev?.addEventListener('click', () => showLightboxAt(lightboxIndex - 1));
  lightboxNext?.addEventListener('click', () => showLightboxAt(lightboxIndex + 1));
  $('#lightboxClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });

  // Subtle scroll reveal
  const reveals = $$('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  }

  // High-precision MediaPipe-inspired Face & Iris Tracker canvas
  const canvas = $('#faceTrackerCanvas');
  const gazeHud = $('#gazeHud');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    // Normalized anatomical landmarks (x, y, z depth for 3D parallax)
    const jaw = [
      [-0.78, -0.22, 0.1], [-0.74, 0.08, 0.18], [-0.63, 0.38, 0.25],
      [-0.44, 0.65, 0.34], [-0.22, 0.84, 0.42], [0, 0.91, 0.46],
      [0.22, 0.84, 0.42], [0.44, 0.65, 0.34], [0.63, 0.38, 0.25],
      [0.74, 0.08, 0.18], [0.78, -0.22, 0.1]
    ];
    const forehead = [
      [-0.72, -0.48, 0.16], [-0.52, -0.74, 0.24], [-0.26, -0.88, 0.3],
      [0, -0.92, 0.32], [0.26, -0.88, 0.3], [0.52, -0.74, 0.24], [0.72, -0.48, 0.16]
    ];
    const contour = [...forehead, ...jaw.slice().reverse()];

    const leftBrow = [[-0.56, -0.32, 0.55], [-0.41, -0.41, 0.64], [-0.24, -0.38, 0.66], [-0.12, -0.31, 0.62]];
    const rightBrow = leftBrow.map(([x, y, z]) => [-x, y, z]);

    const noseBridge = [[0, -0.36, 0.72], [0, -0.14, 0.86], [0, 0.09, 0.98], [0, 0.23, 0.92]];
    const noseBase = [[-0.17, 0.24, 0.74], [-0.08, 0.28, 0.85], [0, 0.29, 0.88], [0.08, 0.28, 0.85], [0.17, 0.24, 0.74]];

    const upperLip = [[-0.29, 0.49, 0.62], [-0.14, 0.45, 0.72], [0, 0.47, 0.75], [0.14, 0.45, 0.72], [0.29, 0.49, 0.62]];
    const lowerLip = [[-0.29, 0.49, 0.62], [-0.14, 0.58, 0.7], [0, 0.61, 0.73], [0.14, 0.58, 0.7], [0.29, 0.49, 0.62]];

    const cheeks = [
      [-0.52, 0.08, 0.52], [-0.36, 0.22, 0.64],
      [0.52, 0.08, 0.52], [0.36, 0.22, 0.64]
    ];

    const state = {
      tx: 0, ty: 0, // target normalized pointer (-1..1)
      cx: 0, cy: 0, // smoothed gaze
      hover: false,
      blink: 0,     // 0 = open, 1 = closed
      nextBlink: 2.2,
      blinkPhase: -1,
      time: 0
    };

    let width = 320, height = 172, dpr = 1;
    function resize() {
      const rect = container.getBoundingClientRect();
      width = Math.max(120, rect.width);
      height = Math.max(100, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(container);
    } else {
      window.addEventListener('resize', resize);
    }

    container.addEventListener('pointermove', event => {
      const rect = container.getBoundingClientRect();
      state.tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      state.ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      state.hover = true;
    });
    container.addEventListener('pointerleave', () => {
      state.hover = false;
    });
    container.addEventListener('pointerdown', () => {
      if (state.blinkPhase < 0) state.blinkPhase = 0;
    });

    const project = (pt, centerX, centerY, scale) => {
      const [x, y, z] = pt;
      const depthShiftX = state.cx * 11 * z;
      const depthShiftY = state.cy * 7 * z;
      return [
        centerX + x * scale * 0.92 + depthShiftX,
        centerY + y * scale + depthShiftY
      ];
    };

    const drawPolyline = (pts, centerX, centerY, scale, closed = false) => {
      ctx.beginPath();
      pts.forEach((pt, idx) => {
        const [px, py] = project(pt, centerX, centerY, scale);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (closed) ctx.closePath();
      ctx.stroke();
    };

    const drawEdge = (a, b, centerX, centerY, scale) => {
      const [ax, ay] = project(a, centerX, centerY, scale);
      const [bx, by] = project(b, centerX, centerY, scale);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    function drawEye(side, centerX, centerY, scale, openFactor) {
      const ex = side * 0.34;
      const ey = -0.14;
      const ez = 0.72;
      const [cx, cy] = project([ex, ey, ez], centerX, centerY, scale);
      const rx = scale * 0.165;
      const ry = Math.max(1.2, scale * 0.088 * openFactor);

      // Subtle outer glow
      const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, rx * 1.45);
      glow.addColorStop(0, 'rgba(167, 196, 181, 0.16)');
      glow.addColorStop(1, 'rgba(167, 196, 181, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, rx * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Almond eyelid contour + clip
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy);
      ctx.quadraticCurveTo(cx, cy - ry * 1.7, cx + rx, cy);
      ctx.quadraticCurveTo(cx, cy + ry * 1.55, cx - rx, cy);
      ctx.closePath();

      ctx.fillStyle = 'rgba(20, 20, 18, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.85)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.clip();

      // Iris & pupil
      const gx = state.cx * rx * 0.38;
      const gy = state.cy * Math.min(ry, scale * 0.085) * 0.42;
      const ix = cx + gx;
      const iy = cy + gy;
      const ir = scale * 0.072;

      const irisGrad = ctx.createRadialGradient(ix, iy, ir * 0.18, ix, iy, ir);
      irisGrad.addColorStop(0, '#071119');
      irisGrad.addColorStop(0.45, '#2b4c3f');
      irisGrad.addColorStop(0.82, '#7fa693');
      irisGrad.addColorStop(1, 'rgba(127, 166, 147, 0.35)');
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(ix, iy, ir, 0, Math.PI * 2);
      ctx.fill();

      // Precision iris ring ticks
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.7)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(ix, iy, ir * 0.86, 0, Math.PI * 2);
      ctx.stroke();

      // Pupil
      ctx.fillStyle = '#04090f';
      ctx.beginPath();
      ctx.arc(ix, iy, ir * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Specular highlight
      ctx.fillStyle = 'rgba(250, 246, 238, 0.92)';
      ctx.beginPath();
      ctx.arc(ix - ir * 0.28, iy - ir * 0.28, ir * 0.16, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Corner tracking reticle ticks around iris
      const bracketR = rx * 1.18;
      const bLen = 4;
      ctx.strokeStyle = 'rgba(224, 98, 62, 0.48)';
      ctx.lineWidth = 1;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
        const bx = cx + sx * bracketR;
        const by = cy + sy * (scale * 0.125);
        ctx.beginPath();
        ctx.moveTo(bx, by - sy * bLen);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx - sx * bLen, by);
        ctx.stroke();
      });

      // Tiny landmark dots at eye corners
      ctx.fillStyle = '#e8e1d3';
      [cx - rx, cx + rx].forEach(px => {
        ctx.beginPath();
        ctx.arc(px, cy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      return [ix, iy];
    }

    function drawFrame(dt) {
      state.time += dt;

      // Gentle autonomous gaze scan when idle
      if (!state.hover && !reducedMotion) {
        state.tx = Math.sin(state.time * 0.85) * 0.52;
        state.ty = Math.cos(state.time * 0.55) * 0.34;
      }

      // Smooth exponential damping
      const lerp = reducedMotion ? 1 : 0.12;
      state.cx += (state.tx - state.cx) * lerp;
      state.cy += (state.ty - state.cy) * lerp;

      // Natural blinking
      if (!reducedMotion) {
        state.nextBlink -= dt;
        if (state.nextBlink <= 0 && state.blinkPhase < 0) {
          state.blinkPhase = 0;
          state.nextBlink = 3.2 + Math.random() * 2.4;
        }
        if (state.blinkPhase >= 0) {
          state.blinkPhase += dt * 7.5;
          if (state.blinkPhase >= Math.PI) {
            state.blink = 0;
            state.blinkPhase = -1;
          } else {
            state.blink = Math.sin(state.blinkPhase);
          }
        }
      }
      const openFactor = 1 - state.blink * 0.92;

      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.49;
      const scale = Math.min(width * 0.31, height * 0.43);

      // Subtle camera frame guides
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, 8); ctx.lineTo(centerX, height - 8);
      ctx.moveTo(14, centerY); ctx.lineTo(width - 14, centerY);
      ctx.stroke();

      // Delicate triangulation mesh
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.16)';
      ctx.lineWidth = 0.8;
      drawPolyline(contour, centerX, centerY, scale, true);

      // Cross-face structural lines (MediaPipe style)
      drawEdge(forehead[1], leftBrow[1], centerX, centerY, scale);
      drawEdge(forehead[3], noseBridge[0], centerX, centerY, scale);
      drawEdge(forehead[5], rightBrow[1], centerX, centerY, scale);
      drawEdge(leftBrow[3], noseBridge[0], centerX, centerY, scale);
      drawEdge(rightBrow[3], noseBridge[0], centerX, centerY, scale);
      drawEdge(leftBrow[0], cheeks[0], centerX, centerY, scale);
      drawEdge(rightBrow[0], cheeks[2], centerX, centerY, scale);
      drawEdge(cheeks[0], cheeks[1], centerX, centerY, scale);
      drawEdge(cheeks[2], cheeks[3], centerX, centerY, scale);
      drawEdge(cheeks[1], noseBase[0], centerX, centerY, scale);
      drawEdge(cheeks[3], noseBase[4], centerX, centerY, scale);
      drawEdge(cheeks[1], upperLip[0], centerX, centerY, scale);
      drawEdge(cheeks[3], upperLip[4], centerX, centerY, scale);
      drawEdge(jaw[2], cheeks[0], centerX, centerY, scale);
      drawEdge(jaw[8], cheeks[2], centerX, centerY, scale);
      drawEdge(jaw[4], lowerLip[1], centerX, centerY, scale);
      drawEdge(jaw[6], lowerLip[3], centerX, centerY, scale);
      drawEdge(jaw[5], lowerLip[2], centerX, centerY, scale);

      // Feature contours
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.38)';
      ctx.lineWidth = 1;
      drawPolyline(leftBrow, centerX, centerY, scale);
      drawPolyline(rightBrow, centerX, centerY, scale);
      drawPolyline(noseBridge, centerX, centerY, scale);
      drawPolyline(noseBase, centerX, centerY, scale);
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.3)';
      drawPolyline(upperLip, centerX, centerY, scale);
      drawPolyline(lowerLip, centerX, centerY, scale);

      // Landmark nodes
      const allPts = [...contour, ...leftBrow, ...rightBrow, ...noseBridge, ...noseBase, ...upperLip, ...lowerLip, ...cheeks];
      ctx.fillStyle = 'rgba(232, 225, 211, 0.65)';
      allPts.forEach(pt => {
        const [px, py] = project(pt, centerX, centerY, scale);
        ctx.beginPath();
        ctx.arc(px, py, 1.25, 0, Math.PI * 2);
        ctx.fill();
      });

      // Eyes with iris tracking
      const leftIris = drawEye(-1, centerX, centerY, scale, openFactor);
      const rightIris = drawEye(1, centerX, centerY, scale, openFactor);

      // Faint gaze vector converging toward target point
      const targetX = centerX + state.cx * (width * 0.34);
      const targetY = centerY + state.cy * (height * 0.28);
      ctx.strokeStyle = 'rgba(167, 196, 181, 0.16)';
      ctx.lineWidth = 0.85;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(leftIris[0], leftIris[1]);
      ctx.lineTo(targetX, targetY);
      ctx.moveTo(rightIris[0], rightIris[1]);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Small gaze lock dot
      ctx.strokeStyle = 'rgba(224, 98, 62, 0.68)';
      ctx.beginPath();
      ctx.arc(targetX, targetY, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#e0623e';
      ctx.beginPath();
      ctx.arc(targetX, targetY, 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Update telemetry HUD
      if (gazeHud) {
        gazeHud.textContent = `IRIS ${state.cx >= 0 ? '+' : ''}${state.cx.toFixed(2)}, ${state.cy >= 0 ? '+' : ''}${state.cy.toFixed(2)}`;
      }
    }

    let faceVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        faceVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.01 }).observe(container);
    }
    let lastTime = performance.now();
    function loop(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (faceVisible && !document.hidden && !overlay?.classList.contains('open')) {
        drawFrame(dt);
      }
      if (!reducedMotion) requestAnimationFrame(loop);
    }
    drawFrame(0);
    if (!reducedMotion) requestAnimationFrame(loop);
  }

  // 3D Procedural Brain & VIM Stereotactic Target animation (MRgFUS card)
  const brainCanvas = $('#brainCanvas');
  const brainHud = $('#brainHud');
  if (brainCanvas) {
    const ctx = brainCanvas.getContext('2d');
    const container = brainCanvas.parentElement;

    const points = [];
    const connections = [];

    // Generate two realistic cerebral hemispheres with subtle cortical gyri folding
    const hemispheres = [-1, 1];
    const rings = 18;
    const segs = 26;

    hemispheres.forEach(side => {
      const hemiPts = [];
      for (let i = 0; i <= rings; i++) {
        const v = i / rings;
        const phi = v * Math.PI; // 0..PI (top to bottom)
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        for (let j = 0; j < segs; j++) {
          const u = j / segs;
          const theta = u * Math.PI * 2;

          // Base ellipsoid shape (wider back, tapered front, rounded top)
          let x = Math.cos(theta) * sinPhi * 0.44;
          let y = cosPhi * 0.62;
          let z = Math.sin(theta) * sinPhi * 0.88;

          // Flatten medial wall (longitudinal fissure between hemispheres)
          if (side === -1 && x > 0.04) x = 0.04 + (x - 0.04) * 0.14;
          if (side === 1 && x < -0.04) x = -0.04 + (x + 0.04) * 0.14;

          // Subtle temporal lobe bulge and lower flattening
          if (y > 0.18 && Math.abs(z) < 0.48) {
            x *= 1.12;
            y -= 0.05 * Math.cos(z * 3.1);
          }
          if (y > 0.36) y = 0.36 + (y - 0.36) * 0.42;

          // Cortical gyri/sulci organic ripple
          const ripple =
            0.032 * Math.sin(phi * 7 + theta * 5) +
            0.024 * Math.cos(phi * 11 - theta * 4) +
            0.015 * Math.sin(z * 12 + y * 9);

          x += side * (0.28 + Math.abs(ripple) * 0.4);
          y += ripple * 0.55;
          z += ripple * 0.65;

          const idx = points.length;
          points.push({ x, y, z, side, type: 'cortex' });
          hemiPts.push({ idx, i, j });
        }
      }

      // Connect nearby surface points to suggest cortical mesh
      for (let i = 0; i < rings; i++) {
        for (let j = 0; j < segs; j++) {
          const a = hemiPts[i * segs + j].idx;
          const b = hemiPts[i * segs + ((j + 1) % segs)].idx;
          const c = hemiPts[(i + 1) * segs + j].idx;
          if ((i + j) % 2 === 0) connections.push([a, b]);
          if (i % 2 === 0 && j % 2 === 0) connections.push([a, c]);
        }
      }
    });

    // Cerebellum cluster (rear-bottom)
    for (let i = 0; i < 60; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      const r = 0.24 + Math.random() * 0.05;
      points.push({
        x: side * 0.22 + r * Math.sin(p) * Math.cos(t) * 1.15,
        y: 0.42 + r * Math.cos(p) * 0.68,
        z: -0.52 + r * Math.sin(p) * Math.sin(t) * 0.85,
        side,
        type: 'cerebellum'
      });
    }

    // Brainstem hint
    for (let i = 0; i < 24; i++) {
      const frac = i / 23;
      const angle = (i * 2.399);
      const rad = 0.11 * (1 - frac * 0.28);
      points.push({
        x: Math.cos(angle) * rad,
        y: 0.36 + frac * 0.42,
        z: -0.18 - frac * 0.16 + Math.sin(angle) * rad * 0.8,
        side: 0,
        type: 'stem'
      });
    }

    // Target VIM nucleus (inside left thalamus)
    const vimTarget = { x: -0.19, y: 0.02, z: -0.02 };

    const bState = {
      rotY: 0.6,
      rotX: -0.22,
      targetRotY: 0.6,
      targetRotX: -0.22,
      hover: false,
      time: 0
    };

    let bw = 360, bh = 218, bdpr = 1;
    function resizeBrain() {
      const rect = container.getBoundingClientRect();
      bw = Math.max(140, rect.width);
      bh = Math.max(120, rect.height);
      bdpr = Math.min(window.devicePixelRatio || 1, 2);
      brainCanvas.width = Math.round(bw * bdpr);
      brainCanvas.height = Math.round(bh * bdpr);
      ctx.setTransform(bdpr, 0, 0, bdpr, 0, 0);
    }
    resizeBrain();
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeBrain).observe(container);
    } else {
      window.addEventListener('resize', resizeBrain);
    }

    container.addEventListener('pointermove', event => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      bState.targetRotY = nx * 1.45;
      bState.targetRotX = -0.18 + ny * 0.48;
      bState.hover = true;
    });
    container.addEventListener('pointerleave', () => {
      bState.hover = false;
    });

    function project3D(p, cx, cy, scale, cosY, sinY, cosX, sinX) {
      // Rotate around Y
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      // Rotate around X
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const fov = 3.2;
      const persp = fov / (fov - z2);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy + y2 * scale * persp,
        z: z2,
        persp
      };
    }

    function drawBrain(dt) {
      bState.time += dt;

      if (!bState.hover && !reducedMotion) {
        bState.targetRotY += dt * 0.36;
        bState.targetRotX = -0.2 + Math.sin(bState.time * 0.4) * 0.1;
      }

      const lerp = reducedMotion ? 1 : 0.08;
      bState.rotY += (bState.targetRotY - bState.rotY) * lerp;
      bState.rotX += (bState.targetRotX - bState.rotX) * lerp;

      ctx.clearRect(0, 0, bw, bh);

      const cx = bw * 0.5;
      const cy = bh * 0.49;
      const scale = Math.min(bw * 0.36, bh * 0.54);

      const cosY = Math.cos(bState.rotY);
      const sinY = Math.sin(bState.rotY);
      const cosX = Math.cos(bState.rotX);
      const sinX = Math.sin(bState.rotX);

      // Subtle stereotactic grid ring behind brain
      ctx.strokeStyle = 'rgba(232, 225, 211, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy + scale * 0.62, scale * 0.92, scale * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();

      const projected = points.map(p => ({
        ...project3D(p, cx, cy, scale, cosY, sinY, cosX, sinX),
        type: p.type,
        side: p.side
      }));

      // Draw cortical wireframe edges
      ctx.lineWidth = 0.65;
      connections.forEach(([aIdx, bIdx]) => {
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.03, Math.min(0.24, 0.11 + avgZ * 0.12));
        ctx.strokeStyle = `rgba(226, 219, 204, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      });

      // Draw depth-attenuated brain points
      const sorted = projected.slice().sort((a, b) => a.z - b.z);
      sorted.forEach(pt => {
        const depth = Math.max(0, Math.min(1, (pt.z + 1.0) / 2.0));
        if (pt.type === 'cerebellum') {
          ctx.fillStyle = `rgba(130, 168, 152, ${(0.2 + depth * 0.56).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 1.0 + depth * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (pt.type === 'stem') {
          ctx.fillStyle = `rgba(186, 179, 165, ${(0.18 + depth * 0.46).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 0.9 + depth * 0.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(237, 230, 216, ${(0.14 + depth * 0.7).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 0.75 + depth * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Project & render glowing VIM thalamic target + ultrasound pulse
      const tProj = project3D(vimTarget, cx, cy, scale, cosY, sinY, cosX, sinX);
      const pulse = (bState.time * 0.85) % 1;
      const ringR = (6 + pulse * 26) * tProj.persp;
      const ringAlpha = (1 - pulse) * 0.72;

      const glow = ctx.createRadialGradient(tProj.sx, tProj.sy, 1, tProj.sx, tProj.sy, 22 * tProj.persp);
      glow.addColorStop(0, 'rgba(224, 98, 62, 0.95)');
      glow.addColorStop(0.35, 'rgba(224, 98, 62, 0.35)');
      glow.addColorStop(1, 'rgba(224, 98, 62, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(tProj.sx, tProj.sy, 22 * tProj.persp, 0, Math.PI * 2);
      ctx.fill();

      // Expanding MRgFUS focal wave ring
      ctx.strokeStyle = `rgba(224, 98, 62, ${ringAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(tProj.sx, tProj.sy, ringR, 0, Math.PI * 2);
      ctx.stroke();

      // Core target dot
      ctx.fillStyle = '#fff3ec';
      ctx.beginPath();
      ctx.arc(tProj.sx, tProj.sy, 2.8 * tProj.persp, 0, Math.PI * 2);
      ctx.fill();

      // Tiny crosshair around target
      ctx.strokeStyle = 'rgba(224, 98, 62, 0.84)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(tProj.sx - 8, tProj.sy); ctx.lineTo(tProj.sx - 4, tProj.sy);
      ctx.moveTo(tProj.sx + 4, tProj.sy); ctx.lineTo(tProj.sx + 8, tProj.sy);
      ctx.moveTo(tProj.sx, tProj.sy - 8); ctx.lineTo(tProj.sx, tProj.sy - 4);
      ctx.moveTo(tProj.sx, tProj.sy + 4); ctx.lineTo(tProj.sx, tProj.sy + 8);
      ctx.stroke();

      if (brainHud) {
        const deg = Math.round((((bState.rotY * 180) / Math.PI) % 360 + 360) % 360);
        brainHud.textContent = `VIM · ${String(deg).padStart(3, '0')}°`;
      }
    }

    let brainVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        brainVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.01 }).observe(container);
    }
    let bLast = performance.now();
    function brainLoop(now) {
      const dt = Math.min(0.05, (now - bLast) / 1000);
      bLast = now;
      if (brainVisible && !document.hidden && !overlay?.classList.contains('open')) {
        drawBrain(dt);
      }
      if (!reducedMotion) requestAnimationFrame(brainLoop);
    }
    drawBrain(0);
    if (!reducedMotion) requestAnimationFrame(brainLoop);
  }

  // Copy email button
  const copyEmailBtn = $('#copyEmail');
  copyEmailBtn?.addEventListener('click', async () => {
    const email = 'pablotocagutierrez@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('input');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }
    copyEmailBtn.textContent = uiText[language].copiedText;
    copyEmailBtn.classList.add('copied');
    setTimeout(() => {
      copyEmailBtn.textContent = uiText[language].copyText;
      copyEmailBtn.classList.remove('copied');
    }, 2000);
  });

  // Basic focus trap inside open project modal
  document.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || !overlay?.classList.contains('open') || lightbox?.classList.contains('open')) return;
    const focusables = $$('button:not([disabled]), a[href], [tabindex="0"], video[controls]', overlay);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Scroll progress bar
  const scrollProgress = $('#scrollProgress');
  function updateProgress() {
    if (!scrollProgress) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Section-aware subtle editorial animated background
  const bgCanvas = $('#bgCanvas');
  if (bgCanvas) {
    const bctx = bgCanvas.getContext('2d');
    const sections = ['home', 'about', 'experience', 'projects', 'contact'].map(id => document.getElementById(id)).filter(Boolean);
    const weights = { home: 1, about: 0, experience: 0, projects: 0, contact: 0 };
    let activeSection = 'home';

    let vw = window.innerWidth, vh = window.innerHeight, dpr = 1;
    function resizeBg() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      bgCanvas.width = Math.round(vw * dpr);
      bgCanvas.height = Math.round(vh * dpr);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeBg();
    window.addEventListener('resize', resizeBg);

    const navLinks = $$('.main-nav a');
    function updateActiveNav(current) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }
    function detectSection() {
      const probe = window.scrollY + vh * 0.42;
      let current = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= probe) current = sec.id;
      }
      activeSection = current;
      updateActiveNav(current);
    }
    window.addEventListener('scroll', detectSection, { passive: true });
    detectSection();

    // Seeded nodes for the "about" neural/cellular layer
    const nodes = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41 + 17) % 100) / 100,
      vx: Math.sin(i * 1.9) * 0.008,
      vy: Math.cos(i * 1.3) * 0.006,
      r: 1.4 + (i % 3) * 0.7
    }));

    function drawHomeLayer(alpha, t) {
      if (alpha < 0.01) return;
      bctx.save();
      bctx.globalAlpha = alpha;
      const cx = vw * 0.78;
      const cy = vh * 0.44;
      const baseR = Math.min(vw, vh) * 0.22;
      bctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        bctx.strokeStyle = i % 2 === 0 ? 'rgba(184,74,44,0.11)' : 'rgba(28,26,23,0.06)';
        bctx.beginPath();
        const steps = 90;
        for (let s = 0; s <= steps; s++) {
          const a = (s / steps) * Math.PI * 2;
          const wobble = Math.sin(a * 3 + t * 0.28 + i * 0.8) * (8 + i * 4) + Math.cos(a * 2 - t * 0.18 + i) * 6;
          const r = baseR + i * 42 + wobble;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r * 0.82;
          if (s === 0) bctx.moveTo(px, py);
          else bctx.lineTo(px, py);
        }
        bctx.closePath();
        bctx.stroke();
      }
      bctx.restore();
    }

    function drawAboutLayer(alpha, dt) {
      if (alpha < 0.01) return;
      bctx.save();
      bctx.globalAlpha = alpha;
      nodes.forEach(n => {
        if (!reducedMotion) {
          n.x = (n.x + n.vx * dt + 1) % 1;
          n.y = (n.y + n.vy * dt + 1) % 1;
        }
      });
      bctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const ax = nodes[i].x * vw;
        const ay = nodes[i].y * vh;
        for (let j = i + 1; j < nodes.length; j++) {
          const bx = nodes[j].x * vw;
          const by = nodes[j].y * vh;
          const dist = Math.hypot(bx - ax, by - ay);
          if (dist < 175) {
            bctx.strokeStyle = `rgba(43,76,63,${((1 - dist / 175) * 0.12).toFixed(3)})`;
            bctx.beginPath();
            bctx.moveTo(ax, ay);
            bctx.lineTo(bx, by);
            bctx.stroke();
          }
        }
        bctx.fillStyle = i % 5 === 0 ? 'rgba(184,74,44,0.22)' : 'rgba(43,76,63,0.18)';
        bctx.beginPath();
        bctx.arc(ax, ay, nodes[i].r, 0, Math.PI * 2);
        bctx.fill();
      }
      bctx.restore();
    }

    function drawExperienceLayer(alpha) {
      if (alpha < 0.01) return;
      bctx.save();
      bctx.globalAlpha = alpha;
      const spacing = 84;
      const offset = (window.scrollY * 0.25) % spacing;
      bctx.strokeStyle = 'rgba(28,26,23,0.045)';
      bctx.lineWidth = 1;
      for (let y = -offset; y < vh; y += spacing) {
        bctx.beginPath();
        bctx.moveTo(0, y);
        bctx.lineTo(vw, y);
        bctx.stroke();
      }
      const railX = vw * 0.14;
      bctx.strokeStyle = 'rgba(184,74,44,0.12)';
      bctx.beginPath();
      bctx.moveTo(railX, 0);
      bctx.lineTo(railX, vh);
      bctx.stroke();
      for (let y = -offset; y < vh; y += spacing) {
        bctx.beginPath();
        bctx.moveTo(railX - 8, y);
        bctx.lineTo(railX + 8, y);
        bctx.stroke();
      }
      bctx.restore();
    }

    function drawProjectsLayer(alpha, t) {
      if (alpha < 0.01) return;
      bctx.save();
      bctx.globalAlpha = alpha;
      const midY = vh * 0.52;
      bctx.lineWidth = 1.15;
      // Gentle biomedical sine wave
      bctx.strokeStyle = 'rgba(43,76,63,0.11)';
      bctx.beginPath();
      for (let x = 0; x <= vw; x += 6) {
        const y = midY + Math.sin(x * 0.008 + t * 0.55) * 34 + Math.sin(x * 0.019 - t * 0.35) * 14;
        if (x === 0) bctx.moveTo(x, y);
        else bctx.lineTo(x, y);
      }
      bctx.stroke();

      // Secondary offset clipped wave
      bctx.strokeStyle = 'rgba(184,74,44,0.1)';
      bctx.beginPath();
      for (let x = 0; x <= vw; x += 6) {
        const raw = Math.sin(x * 0.01 + t * 0.42) * 58;
        const clipped = Math.max(-28, Math.min(28, raw));
        const y = midY + 90 + clipped;
        if (x === 0) bctx.moveTo(x, y);
        else bctx.lineTo(x, y);
      }
      bctx.stroke();
      bctx.restore();
    }

    function drawContactLayer(alpha, t) {
      if (alpha < 0.01) return;
      bctx.save();
      bctx.globalAlpha = alpha;
      const cx = vw * 0.72;
      const cy = vh * 0.55;
      const maxR = Math.max(vw, vh) * 0.55;
      bctx.lineWidth = 1;
      for (let r = 90; r < maxR; r += 85) {
        bctx.strokeStyle = 'rgba(28,26,23,0.055)';
        bctx.beginPath();
        bctx.arc(cx, cy, r + Math.sin(t * 0.4 + r * 0.01) * 4, 0, Math.PI * 2);
        bctx.stroke();
      }
      bctx.strokeStyle = 'rgba(184,74,44,0.12)';
      bctx.setLineDash([4, 6]);
      bctx.beginPath();
      bctx.moveTo(cx - 240, cy);
      bctx.lineTo(cx + 240, cy);
      bctx.moveTo(cx, cy - 240);
      bctx.lineTo(cx, cy + 240);
      bctx.stroke();
      bctx.setLineDash([]);
      bctx.restore();
    }

    let bgLast = performance.now();
    let bgTime = 0;
    function renderBg(dt) {
      bgTime += dt;
      for (const key of Object.keys(weights)) {
        const target = key === activeSection ? 1 : 0;
        weights[key] += (target - weights[key]) * (reducedMotion ? 1 : 0.06);
      }
      bctx.clearRect(0, 0, vw, vh);
      drawHomeLayer(weights.home, bgTime);
      drawAboutLayer(weights.about, dt);
      drawExperienceLayer(weights.experience);
      drawProjectsLayer(weights.projects, bgTime);
      drawContactLayer(weights.contact, bgTime);
    }
    function bgLoop(now) {
      const dt = Math.min(0.05, (now - bgLast) / 1000);
      bgLast = now;
      if (!document.hidden && !overlay?.classList.contains('open')) {
        renderBg(dt);
      }
      if (!reducedMotion) requestAnimationFrame(bgLoop);
    }
    renderBg(0);
    if (!reducedMotion) requestAnimationFrame(bgLoop);
  }

  // Lightweight cookieless analytics helper (GoatCounter)
  function trackEvent(path, title) {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path, title, event: true });
    }
  }

  // Interactive skill cross-filtering (About -> Projects)
  const skillButtons = $$('.skills .skill-btn');
  const projectCards = $$('.project-row[data-open]');
  const filterBar = $('#skillFilterBar');
  const filterText = $('#skillFilterText');
  const clearFilterBtn = $('#clearSkillFilter');
  let activeSkill = null;

  function updateFilterUI() {
    let matches = 0;
    projectCards.forEach(card => {
      const key = card.dataset.open;
      const tags = (projects[key]?.tags || []).map(t => t.toUpperCase());
      if (!activeSkill) {
        card.classList.remove('is-dimmed', 'is-matched');
        matches++;
      } else if (tags.includes(activeSkill)) {
        card.classList.add('is-matched');
        card.classList.remove('is-dimmed');
        matches++;
      } else {
        card.classList.add('is-dimmed');
        card.classList.remove('is-matched');
      }
    });

    skillButtons.forEach(btn => {
      const isAct = btn.dataset.skill === activeSkill;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    if (filterBar && filterText) {
      if (!activeSkill) {
        filterBar.hidden = true;
      } else {
        filterBar.hidden = false;
        filterText.textContent = language === 'es'
          ? `Filtrando por ${activeSkill} · ${matches} ${matches === 1 ? 'proyecto' : 'proyectos'}`
          : `Filtering by ${activeSkill} · ${matches} ${matches === 1 ? 'project' : 'projects'}`;
      }
    }
  }

  skillButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const skill = btn.dataset.skill;
      if (activeSkill === skill) {
        activeSkill = null;
      } else {
        activeSkill = skill;
        trackEvent(`/filter/${skill.toLowerCase()}`, `Filter skill: ${skill}`);
        $('#projects')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      updateFilterUI();
    });
  });

  clearFilterBtn?.addEventListener('click', () => {
    activeSkill = null;
    updateFilterUI();
  });


  // Interactive glowing cyan J.A.R.V.I.S. eyes animation
  const jarvisCanvas = $('#jarvisEyesCanvas');
  const jarvisHud = $('#jarvisHud');
  if (jarvisCanvas) {
    const jctx = jarvisCanvas.getContext('2d');
    const jContainer = jarvisCanvas.parentElement;

    const jState = {
      tx: 0, ty: 0,
      cx: 0, cy: 0,
      hover: false,
      blink: 0,
      nextBlink: 2.6,
      blinkPhase: -1,
      time: 0
    };

    let jw = 320, jh = 172, jdpr = 1;
    function resizeJarvis() {
      const rect = jContainer.getBoundingClientRect();
      jw = Math.max(120, rect.width);
      jh = Math.max(100, rect.height);
      jdpr = Math.min(window.devicePixelRatio || 1, 2);
      jarvisCanvas.width = Math.round(jw * jdpr);
      jarvisCanvas.height = Math.round(jh * jdpr);
      jctx.setTransform(jdpr, 0, 0, jdpr, 0, 0);
    }
    resizeJarvis();
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeJarvis).observe(jContainer);
    } else {
      window.addEventListener('resize', resizeJarvis);
    }

    jContainer.addEventListener('pointermove', event => {
      const rect = jContainer.getBoundingClientRect();
      jState.tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      jState.ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      jState.hover = true;
    });
    jContainer.addEventListener('pointerleave', () => {
      jState.hover = false;
    });
    jContainer.addEventListener('pointerdown', () => {
      if (jState.blinkPhase < 0) jState.blinkPhase = 0;
    });

    function roundRectPath(ctx, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    }

    function drawJarvis(dt) {
      jState.time += dt;

      if (!jState.hover && !reducedMotion) {
        jState.tx = Math.sin(jState.time * 0.72) * 0.48;
        jState.ty = Math.cos(jState.time * 0.44) * 0.25;
      }

      const lerp = reducedMotion ? 1 : 0.14;
      jState.cx += (jState.tx - jState.cx) * lerp;
      jState.cy += (jState.ty - jState.cy) * lerp;

      if (!reducedMotion) {
        jState.nextBlink -= dt;
        if (jState.nextBlink <= 0 && jState.blinkPhase < 0) {
          jState.blinkPhase = 0;
          jState.nextBlink = 2.8 + Math.random() * 2.6;
        }
        if (jState.blinkPhase >= 0) {
          jState.blinkPhase += dt * 8.2;
          if (jState.blinkPhase >= Math.PI) {
            jState.blink = 0;
            jState.blinkPhase = -1;
          } else {
            jState.blink = Math.sin(jState.blinkPhase);
          }
        }
      }

      jctx.clearRect(0, 0, jw, jh);

      const cx = jw * 0.5;
      const cy = jh * 0.48;
      const eyeW = Math.min(54, jw * 0.14);
      const baseH = eyeW * 0.82;
      const breathe = 1 + Math.sin(jState.time * 2.2) * 0.04;
      const eyeH = Math.max(4, baseH * (1 - jState.blink * 0.9) * breathe);
      const gap = eyeW * 0.68;

      const shiftX = jState.cx * (jw * 0.075);
      const shiftY = jState.cy * (jh * 0.06);

      // Subtle ambient visor grid
      jctx.strokeStyle = 'rgba(86, 214, 255, 0.06)';
      jctx.lineWidth = 1;
      for (let gx = 20; gx < jw; gx += 26) {
        jctx.beginPath();
        jctx.moveTo(gx, 0);
        jctx.lineTo(gx, jh);
        jctx.stroke();
      }

      [-1, 1].forEach(side => {
        const ex = cx + side * (eyeW * 0.5 + gap * 0.5) + shiftX;
        const ey = cy + shiftY;
        const x = ex - eyeW * 0.5;
        const y = ey - eyeH * 0.5;
        const radius = Math.min(16, eyeW * 0.34, eyeH * 0.48);

        // Soft outer cyan glow
        jctx.save();
        jctx.shadowColor = 'rgba(86, 214, 255, 0.85)';
        jctx.shadowBlur = 22;
        const grad = jctx.createLinearGradient(x, y, x, y + eyeH);
        grad.addColorStop(0, '#c8f6ff');
        grad.addColorStop(0.35, '#7de5ff');
        grad.addColorStop(1, '#3bc3eb');
        jctx.fillStyle = grad;
        roundRectPath(jctx, x, y, eyeW, eyeH, radius);
        jctx.fill();
        jctx.restore();

        // Crisp inner specular highlight
        if (eyeH > 12) {
          jctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
          roundRectPath(jctx, x + eyeW * 0.14, y + eyeH * 0.14, eyeW * 0.34, eyeH * 0.2, 6);
          jctx.fill();
        }
      });

      if (jarvisHud) {
        jarvisHud.textContent = jState.hover ? 'TRACKING · ACTIVE' : 'ONLINE · OLLAMA';
      }
    }

    let jarvisVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        jarvisVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.01 }).observe(jContainer);
    }
    let jLast = performance.now();
    function jarvisLoop(now) {
      const dt = Math.min(0.05, (now - jLast) / 1000);
      jLast = now;
      if (jarvisVisible && !document.hidden && !overlay?.classList.contains('open')) {
        drawJarvis(dt);
      }
      if (!reducedMotion) requestAnimationFrame(jarvisLoop);
    }
    drawJarvis(0);
    if (!reducedMotion) requestAnimationFrame(jarvisLoop);
  }

})();
