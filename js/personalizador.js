/**
 * ============================================================================
 * MOTOR INTERACTIVO DEL PERSONALIZADOR DE POLERONES - SERENDIPIA CREACIONES
 * ============================================================================
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. PALETA DE COLORES TEXTILES REALES (Telas habituales en Chile)
  // -------------------------------------------------------------------------
  const FABRIC_COLORS = [
    { id: 'marino', name: 'Azul Marino', hex: '#162238' },
    { id: 'negro', name: 'Negro', hex: '#1a1a1a' },
    { id: 'melange', name: 'Gris Melange', hex: '#9ea3aa' },
    { id: 'carbon', name: 'Gris Carbón', hex: '#3b4252' },
    { id: 'blanco', name: 'Blanco', hex: '#f8fafc' },
    { id: 'burdeo', name: 'Burdeo', hex: '#581423' },
    { id: 'azul_rey', name: 'Azul Rey', hex: '#0047ab' },
    { id: 'verde_botella', name: 'Verde Botella', hex: '#0b4c2b' },
    { id: 'verde_militar', name: 'Verde Militar', hex: '#424c3a' },
    { id: 'rojo', name: 'Rojo Carmesí', hex: '#b91c1c' },
    { id: 'mostaza', name: 'Mostaza Dorado', hex: '#d97706' },
    { id: 'rosado', name: 'Rosado Pastel', hex: '#f472b6' },
    { id: 'celeste', name: 'Celeste Escolar', hex: '#38bdf8' },
    { id: 'naranjo', name: 'Naranjo', hex: '#ea580c' },
    { id: 'morado', name: 'Morado', hex: '#6b21a8' },
    { id: 'beige', name: 'Beige / Crema', hex: '#d7c6a5' },
    { id: 'amarillo', name: 'Amarillo Claro', hex: '#fde047' },
    { id: 'lavanda', name: 'Lavanda', hex: '#c084fc' }
  ];

  // -------------------------------------------------------------------------
  // 2. CATÁLOGO COMPLETO DE MODELOS Y SUBMODELOS
  // -------------------------------------------------------------------------
  const CATALOG = {
    americano: {
      name: 'Americano',
      icon: '🏈',
      colorTheme: '#3b82f6',
      submodels: [
        { id: 'americano_basico', name: 'Americano / Básico', cuts: ['torso', 'mangas', 'cuello_pretinas', 'franja_botones', 'broches'] },
        { id: 'americano_capucha', name: 'Americano / Con Capucha', cuts: ['torso', 'mangas', 'gorro_ext', 'gorro_int', 'cuello_pretinas', 'franja_botones', 'broches'] },
        { id: 'americano_linea', name: 'Americano / Una Línea', cuts: ['torso', 'mangas', 'cuello_pretinas', 'lineas_rib', 'franja_botones', 'broches'] },
        { id: 'americano_doble_linea', name: 'Americano / Doble Línea', cuts: ['torso', 'mangas', 'cuello_pretinas', 'lineas_rib', 'franja_botones', 'broches'] },
        { id: 'americano_capucha_linea', name: 'Americano / Con Capucha + Líneas', cuts: ['torso', 'mangas', 'gorro_ext', 'gorro_int', 'cuello_pretinas', 'lineas_rib', 'franja_botones', 'broches'] }
      ]
    },
    canguro: {
      name: 'Canguro',
      icon: '🦘',
      colorTheme: '#ef4444',
      submodels: [
        { id: 'canguro_regular', name: 'Canguro / Regular', cuts: ['torso', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_ranglan', name: 'Canguro / Manga Ranglan', cuts: ['torso', 'mangas_ranglan', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_franja_pecho', name: 'Canguro / Franja Pecho', cuts: ['pecho_sup', 'franja_pecho', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_franja_horizontal', name: 'Canguro / Franja Horizontal', cuts: ['pecho_sup', 'franja_central', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_corte_bolsillo', name: 'Canguro / Corte Sobre Bolsillo', cuts: ['pecho_sup', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_corte_superior', name: 'Canguro / Corte Superior', cuts: ['pecho_sup', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_doble_franja', name: 'Canguro / Doble Franja', cuts: ['pecho_sup', 'franja_1', 'franja_2', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_diagonal', name: 'Canguro / Franja Diagonal', cuts: ['pecho_diagonal', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_zigzag', name: 'Canguro / Corte Zig Zag', cuts: ['pecho_zigzag', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_punta_v', name: 'Canguro / Corte en Punta / V', cuts: ['pecho_v', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_mangas_dif', name: 'Canguro / Mangas Diferentes', cuts: ['torso', 'manga_izq', 'manga_der', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] },
        { id: 'canguro_bicolor', name: 'Canguro / Bicolor Mitad y Mitad', cuts: ['mitad_izq', 'mitad_der', 'manga_izq', 'manga_der', 'gorro_ext', 'gorro_int', 'bolsillo', 'pretina_punos', 'cordon'] }
      ]
    },
    neck: {
      name: 'Neck',
      icon: '🧣',
      colorTheme: '#06b6d4',
      submodels: [
        { id: 'neck_basico', name: 'Neck / Básico 1/4 Cierre', cuts: ['torso', 'mangas_ranglan', 'cuello_alto', 'cierre', 'bolsillos_laterales', 'pretina_punos'] }
      ]
    },
    polo: {
      name: 'Polo',
      icon: '👕',
      colorTheme: '#eab308',
      submodels: [
        { id: 'polo_basico', name: 'Polo / Básico', cuts: ['torso', 'mangas', 'cuello_rib', 'pretina_punos'] },
        { id: 'polo_corte_pecho', name: 'Polo / Corte Pecho', cuts: ['pecho_sup', 'cuerpo_inf', 'mangas', 'cuello_rib', 'pretina_punos'] },
        { id: 'polo_corte_horizontal', name: 'Polo / Corte Horizontal', cuts: ['pecho_sup', 'franja_central', 'cuerpo_inf', 'mangas', 'cuello_rib', 'pretina_punos'] },
        { id: 'polo_manga_2cortes', name: 'Polo / Manga 2 Cortes', cuts: ['torso', 'mangas', 'manga_franja', 'cuello_rib', 'pretina_punos'] },
        { id: 'polo_ranglan', name: 'Polo / Manga Ranglan 2 Cortes', cuts: ['torso', 'mangas_ranglan', 'manga_franja', 'cuello_rib', 'pretina_punos'] }
      ]
    },
    zipper: {
      name: 'Zipper',
      icon: '⚡',
      colorTheme: '#e33391',
      submodels: [
        { id: 'zipper_regular', name: 'Zipper / Regular', cuts: ['torso', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_franja_pecho', name: 'Zipper / Franja Pecho', cuts: ['pecho_sup', 'franja_pecho', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_franja_horizontal', name: 'Zipper / Franja Horizontal', cuts: ['pecho_sup', 'franja_central', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_corte_horizontal', name: 'Zipper / Corte Horizontal', cuts: ['pecho_sup', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_corte_diagonal', name: 'Zipper / Corte Diagonal', cuts: ['pecho_diagonal', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_corte_bolsillo', name: 'Zipper / Corte Sobre Bolsillo', cuts: ['pecho_sup', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_ranglan', name: 'Zipper / Manga Ranglan', cuts: ['torso', 'mangas_ranglan', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_franja_diagonal', name: 'Zipper / Franja Diagonal', cuts: ['pecho_sup', 'franja_diagonal', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] },
        { id: 'zipper_diagonal_triangulo', name: 'Zipper / Diagonal + Triángulo', cuts: ['pecho_triangulo', 'cuerpo_inf', 'mangas', 'gorro_ext', 'gorro_int', 'bolsillos_div', 'cierre_full', 'pretina_punos', 'cordon'] }
      ]
    }
  };

  // Nombres legibles para el dropdown "¿Qué vas a pintar?"
  const PART_LABELS = {
    torso: 'Torso / Cuerpo Completo',
    pecho_sup: 'Pecho / Parte Superior',
    franja_pecho: 'Franja de Pecho',
    franja_central: 'Franja Central',
    franja_1: 'Franja Superior',
    franja_2: 'Franja Inferior',
    franja_diagonal: 'Franja Diagonal',
    pecho_diagonal: 'Corte Diagonal Superior',
    pecho_zigzag: 'Corte Zig Zag Pecho',
    pecho_v: 'Corte en Punta / V',
    pecho_triangulo: 'Corte Triángulo Superior',
    cuerpo_inf: 'Cuerpo / Parte Inferior',
    mangas: 'Mangas (Ambas)',
    manga_izq: 'Manga Izquierda',
    manga_der: 'Manga Derecha',
    mangas_ranglan: 'Mangas Corte Ranglan',
    manga_franja: 'Franja de Mangas',
    gorro_ext: 'Capucha (Exterior)',
    gorro_int: 'Forro Interior Capucha',
    cuello_alto: 'Cuello Alto con Cierre',
    cuello_rib: 'Cuello Redondo Rib',
    cuello_pretinas: 'Cuello, Pretina y Puños',
    pretina_punos: 'Pretina de Cintura y Puños',
    lineas_rib: 'Líneas de Contraste en Rib',
    bolsillo: 'Bolsillo Canguro',
    bolsillos_laterales: 'Bolsillos Laterales',
    bolsillos_div: 'Bolsillos Delanteros',
    franja_botones: 'Franja de Botones / Broches',
    broches: 'Botones / Broches Metálicos',
    cierre: 'Cierre Metálico 1/4',
    cierre_full: 'Cierre Frontal Completo',
    cordon: 'Cordón de Capucha',
    mitad_izq: 'Mitad Izquierda Torso',
    mitad_der: 'Mitad Derecha Torso'
  };

  // -------------------------------------------------------------------------
  // 3. ESTADO GLOBAL DE LA APLICACIÓN
  // -------------------------------------------------------------------------
  let state = {
    categoryKey: 'canguro',
    submodelId: 'canguro_regular',
    activePart: 'torso',
    selectedColorHex: '#162238',
    colors: {},
    // Textos múltiples tanto en frente como en espalda
    texts: [
      {
        id: 't_gen',
        text: 'GENERACIÓN 2026',
        view: 'espalda', // 'espalda' | 'frente'
        x: 200,
        y: 160,
        size: 14,
        font: "'Plus Jakarta Sans', sans-serif",
        color: '#ffffff',
        isNick: false
      },
      {
        id: 't_nick',
        text: '#MATI',
        view: 'espalda',
        x: 200,
        y: 200,
        size: 11,
        font: "'Plus Jakarta Sans', sans-serif",
        color: '#ffffff',
        isNick: true
      }
    ],
    activeTextId: 't_gen',

    // Imágenes múltiples tanto en frente como en espalda
    images: [],
    activeImageId: null,

    // Destino seleccionado para la próxima imagen subida
    newImageUploadTarget: 'frente',

    activeView: 'ambos', // 'ambos', 'frente', o 'espalda'
    hasPickedInitialModel: false,
    students: []
  };

  // -------------------------------------------------------------------------
  // 4. ELEMENTOS DEL DOM
  // -------------------------------------------------------------------------
  const elements = {
    currentModelName: document.getElementById('currentModelName'),
    btnChangeModel: document.getElementById('btnChangeModel'),
    modelPickerModal: document.getElementById('modelPickerModal'),
    modalTitle: document.getElementById('modalTitle'),
    modalSubtitle: document.getElementById('modalSubtitle'),
    btnBackToFamilies: document.getElementById('btnBackToFamilies'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    modalCategoriesNav: document.getElementById('modalCategoriesNav'),
    submodelsGrid: document.getElementById('submodelsGrid'),
    partSelectorDropdown: document.getElementById('partSelectorDropdown'),
    currentColorDot: document.getElementById('currentColorDot'),
    currentColorText: document.getElementById('currentColorText'),
    paletteGrid: document.getElementById('paletteGrid'),
    inputNativeColor: document.getElementById('inputNativeColor'),
    toolTabBtns: document.querySelectorAll('.tool-tab-btn'),
    tabPanes: document.querySelectorAll('.tab-pane'),

    // GESTIÓN DE TEXTOS MULTICAPA
    btnAddText: document.getElementById('btnAddText'),
    textLayersList: document.getElementById('textLayersList'),
    activeTextEditor: document.getElementById('activeTextEditor'),
    activeTextEditorTitle: document.getElementById('activeTextEditorTitle'),
    inputTextContent: document.getElementById('inputTextContent'),
    btnTextTargetFrente: document.getElementById('btnTextTargetFrente'),
    btnTextTargetEspalda: document.getElementById('btnTextTargetEspalda'),
    btnTextStyleNormal: document.getElementById('btnTextStyleNormal'),
    btnTextStyleNick: document.getElementById('btnTextStyleNick'),
    sliderTextSize: document.getElementById('sliderTextSize'),
    labelValTextSize: document.getElementById('labelValTextSize'),
    btnTextSizeDown: document.getElementById('btnTextSizeDown'),
    btnTextSizeUp: document.getElementById('btnTextSizeUp'),
    sliderTextRotate: document.getElementById('sliderTextRotate'),
    labelValTextRotate: document.getElementById('labelValTextRotate'),
    btnTextRotateLeft: document.getElementById('btnTextRotateLeft'),
    btnTextRotateRight: document.getElementById('btnTextRotateRight'),
    btnTextRotateReset: document.getElementById('btnTextRotateReset'),
    fontOptionBtns: document.querySelectorAll('.font-option-btn'),
    inputTextColor: document.getElementById('inputTextColor'),
    btnPosArriba: document.getElementById('btnPosArriba'),
    btnPosCentro: document.getElementById('btnPosCentro'),
    btnPosAbajo: document.getElementById('btnPosAbajo'),
    btnPosPechoIzq: document.getElementById('btnPosPechoIzq'),
    btnPosPechoDer: document.getElementById('btnPosPechoDer'),
    btnDeleteCurrentText: document.getElementById('btnDeleteCurrentText'),

    // GESTIÓN DE IMÁGENES MULTICAPA
    btnUploadTargetFrente: document.getElementById('btnUploadTargetFrente'),
    btnUploadTargetEspalda: document.getElementById('btnUploadTargetEspalda'),
    imageFileInputUniversal: document.getElementById('imageFileInputUniversal'),
    uploadDropzoneUniversal: document.getElementById('uploadDropzoneUniversal'),
    imageLayersList: document.getElementById('imageLayersList'),
    activeImageEditor: document.getElementById('activeImageEditor'),
    activeImageEditorTitle: document.getElementById('activeImageEditorTitle'),
    btnImgTargetFrente: document.getElementById('btnImgTargetFrente'),
    btnImgTargetEspalda: document.getElementById('btnImgTargetEspalda'),
    sliderImageSize: document.getElementById('sliderImageSize'),
    labelValImageSize: document.getElementById('labelValImageSize'),
    btnImageSizeDown: document.getElementById('btnImageSizeDown'),
    btnImageSizeUp: document.getElementById('btnImageSizeUp'),
    sliderImageRotate: document.getElementById('sliderImageRotate'),
    labelValImageRotate: document.getElementById('labelValImageRotate'),
    btnImageRotateLeft: document.getElementById('btnImageRotateLeft'),
    btnImageRotateRight: document.getElementById('btnImageRotateRight'),
    btnImageRotateReset: document.getElementById('btnImageRotateReset'),
    btnImgPosArriba: document.getElementById('btnImgPosArriba'),
    btnImgPosCentro: document.getElementById('btnImgPosCentro'),
    btnImgPosAbajo: document.getElementById('btnImgPosAbajo'),
    btnImgPosPechoIzq: document.getElementById('btnImgPosPechoIzq'),
    btnImgPosPechoDer: document.getElementById('btnImgPosPechoDer'),
    btnDeleteCurrentImage: document.getElementById('btnDeleteCurrentImage'),

    // Canvas y SVGs
    frontSvgContainer: document.getElementById('frontSvgContainer'),
    backSvgContainer: document.getElementById('backSvgContainer'),
    viewPillBtns: document.querySelectorAll('.view-pill-btn'),
    viewCardFront: document.getElementById('viewCardFront'),
    viewCardBack: document.getElementById('viewCardBack'),

    // Acciones
    btnWhatsAppQuote: document.getElementById('btnWhatsAppQuote'),
    btnDownloadPng: document.getElementById('btnDownloadPng'),
    btnResetAll: document.getElementById('btnResetAll'),
    toastNotice: document.getElementById('toastNotice'),
    toastMessage: document.getElementById('toastMessage'),

    // GESTOR DE LISTA DE CURSO (ROSTER)
    btnOpenRosterModal: document.getElementById('btnOpenRosterModal'),
    rosterCountBadge: document.getElementById('rosterCountBadge'),
    rosterModal: document.getElementById('rosterModal'),
    btnCloseRosterModal: document.getElementById('btnCloseRosterModal'),
    rosterTotalStudents: document.getElementById('rosterTotalStudents'),
    rosterTotalNicks: document.getElementById('rosterTotalNicks'),
    rosterSizesBreakdown: document.getElementById('rosterSizesBreakdown'),
    formAddStudent: document.getElementById('formAddStudent'),
    btnAddStudent: document.getElementById('btnAddStudent'),
    inputStudentName: document.getElementById('inputStudentName'),
    inputStudentNick: document.getElementById('inputStudentNick'),
    selectStudentSize: document.getElementById('selectStudentSize'),
    btnToggleBulk: document.getElementById('btnToggleBulk'),
    rosterBulkContainer: document.getElementById('rosterBulkContainer'),
    textareaBulkRoster: document.getElementById('textareaBulkRoster'),
    btnProcessBulk: document.getElementById('btnProcessBulk'),
    btnCancelBulk: document.getElementById('btnCancelBulk'),
    rosterTable: document.getElementById('rosterTable'),
    rosterTableBody: document.getElementById('rosterTableBody'),
    rosterEmptyState: document.getElementById('rosterEmptyState'),
    btnExportCsv: document.getElementById('btnExportCsv'),
    btnClearRoster: document.getElementById('btnClearRoster'),
    btnDoneRoster: document.getElementById('btnDoneRoster')
  };

  // -------------------------------------------------------------------------
  // 5. INICIALIZACIÓN
  // -------------------------------------------------------------------------
  function init() {
    renderPaletteSwatches();
    setSubmodel('canguro', 'canguro_regular');
    renderTextList();
    renderImageList();
    initRosterFromStorage();
    setupEventListeners();
    setupTabNavigation();
    // Mostrar Paso 1 (Elección de Tipo de Polerón) al abrir la página
    setDialog(elements.modelPickerModal, true);
    renderModalFamiliesStep();
  }

  // -------------------------------------------------------------------------
  // 6. GENERADOR DE PALETA DE COLORES
  // -------------------------------------------------------------------------
  function renderPaletteSwatches() {
    elements.paletteGrid.innerHTML = '';
    FABRIC_COLORS.forEach(color => {
      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'color-swatch';
      swatch.style.backgroundColor = color.hex;
      swatch.title = color.name;
      swatch.setAttribute('aria-label', color.name);
      swatch.setAttribute('data-hex', color.hex);
      swatch.setAttribute('data-name', color.name);

      if (color.hex.toLowerCase() === state.selectedColorHex.toLowerCase()) {
        swatch.classList.add('active');
      }

      swatch.addEventListener('click', () => {
        applyColor(color.hex, color.name);
      });

      elements.paletteGrid.appendChild(swatch);
    });
  }

  // -------------------------------------------------------------------------
  // 7. APLICACIÓN DE COLOR Y ACTUALIZACIÓN DE INDICADORES
  // -------------------------------------------------------------------------
  function updateColorIndicators(hex) {
    const effectiveHex = hex || state.colors[state.activePart] || state.selectedColorHex || '#162238';
    state.selectedColorHex = effectiveHex;
    elements.currentColorDot.style.backgroundColor = effectiveHex;
    const foundColor = FABRIC_COLORS.find(c => c.hex.toLowerCase() === effectiveHex.toLowerCase());
    elements.currentColorText.textContent = foundColor ? foundColor.name : effectiveHex;

    // Actualizar clase activa en swatches
    document.querySelectorAll('.color-swatch').forEach(s => {
      const selected = s.dataset.hex.toLowerCase() === effectiveHex.toLowerCase();
      s.classList.toggle('active', selected);
      s.setAttribute('aria-pressed', String(selected));
    });
  }

  function applyColor(hex, name) {
    state.selectedColorHex = hex;
    state.colors[state.activePart] = hex;

    // Sincronización interna de ribetes acanalados (Americano y otros)
    if (state.activePart === 'cuello_pretinas') {
      state.colors['pretina_punos'] = hex;
      state.colors['cuello_rib'] = hex;
    } else if (state.activePart === 'pretina_punos') {
      state.colors['cuello_pretinas'] = hex;
    }

    // Actualizar indicador visual
    updateColorIndicators(hex);

    // Actualizar los SVG en tiempo real
    updateSvgColors();
  }

  // -------------------------------------------------------------------------
  // 8. CONFIGURACIÓN DEL SUBMODELO ACTIVO
  // -------------------------------------------------------------------------
  function setSubmodel(catKey, subId) {
    state.categoryKey = catKey;
    state.submodelId = subId;
    const cat = CATALOG[catKey];
    const sub = cat.submodels.find(s => s.id === subId) || cat.submodels[0];

    // Actualizar títulos
    elements.currentModelName.textContent = sub.name;

    // Poblar selector de partes
    elements.partSelectorDropdown.innerHTML = '';
    sub.cuts.forEach(partKey => {
      const opt = document.createElement('option');
      opt.value = partKey;
      opt.textContent = PART_LABELS[partKey] || partKey;
      elements.partSelectorDropdown.appendChild(opt);
    });

    // Por defecto, inicializar partes sin color a tonos textiles armónicos
    state.activePart = sub.cuts[0];
    elements.partSelectorDropdown.value = state.activePart;

    // Asignar colores por defecto si no existen
    sub.cuts.forEach(part => {
      if (!state.colors[part]) {
        if (part.includes('manga')) state.colors[part] = '#162238'; // Marino
        else if (part.includes('pecho') || part.includes('franja')) state.colors[part] = '#f8fafc'; // Blanco
        else if (part.includes('gorro_int')) state.colors[part] = '#581423'; // Burdeo
        else if (part.includes('cordon') || part.includes('broches') || part.includes('cierre') || part.includes('lineas_rib')) state.colors[part] = '#f8fafc';
        else if (part === 'cuello_pretinas' || part === 'pretina_punos' || part === 'cuello_rib') state.colors[part] = '#162238';
        else state.colors[part] = '#162238'; // Marino base
      }
    });

    // Sincronizar indicadores con la parte inicial
    updateColorIndicators(state.colors[state.activePart]);

    // Renderizar SVGs Vectoriales de Frente y Espalda
    renderHoodieSvgs(sub);
    updateSvgColors();
    updateTextOverlays();
    updateImagesOverlays();
  }

  // -------------------------------------------------------------------------
  // 9. MOTOR RENDERIZADOR SVG MODULAR (VISTA FRENTE Y ESPALDA)
  // -------------------------------------------------------------------------
  function renderHoodieSvgs(submodel) {
    const subId = submodel.id;

    // Generar SVG Frente
    elements.frontSvgContainer.innerHTML = buildSvgMarkup({
      view: 'frente',
      category: state.categoryKey,
      submodelId: subId
    });

    // Generar SVG Espalda
    elements.backSvgContainer.innerHTML = buildSvgMarkup({
      view: 'espalda',
      category: state.categoryKey,
      submodelId: subId
    });

    // Vincular clic interactivo en las piezas del SVG
    attachSvgPartListeners();
  }

  /**
   * Construye el SVG vectorial realista con sombras de tela, pliegues anatómicos y pespuntes
   * Sincronizado al 100% con todos los submodelos y cortes del catálogo.
   */
  function buildSvgMarkup(opts) {
    const isFront = opts.view === 'frente';
    const cat = opts.category;
    const subId = opts.submodelId;

    const hasHood = cat === 'canguro' || cat === 'zipper' || subId.includes('capucha');
    const hasPocket = cat === 'canguro' || cat === 'zipper';
    const isFullZip = cat === 'zipper';
    const isAmericano = cat === 'americano';
    const isNeck = cat === 'neck';
    const isPolo = cat === 'polo';
    const isRanglan = subId.includes('ranglan') || isNeck;
    const hasRibLines = isAmericano && subId.includes('linea');
    const isDoubleLine = subId.includes('doble_linea');

    // En el modelo Americano, cuello, pretina y puños forman un solo corte conjunto: 'cuello_pretinas'
    const ribPartKey = isAmericano ? 'cuello_pretinas' : 'pretina_punos';

    let bodyPaths = '';
    let sleevesPaths = '';
    let detailsPaths = '';
    let shadingPaths = '';

    // A. MANGAS (Curvas anatómicas con caída natural desde el hombro hasta el puño)
    if (subId.includes('mangas_dif') || subId.includes('bicolor')) {
      sleevesPaths = `
        <!-- Manga Izquierda Anatómica (Sisa curva realista) -->
        <path class="hoodie-part" data-part="manga_izq" d="M114 94 C84 120, 50 188, 36 300 Q55 308, 74 313 C90 264, 110 208, 128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Manga Derecha Anatómica (Sisa curva realista) -->
        <path class="hoodie-part" data-part="manga_der" d="M286 94 C316 120, 350 188, 364 300 Q345 308, 326 313 C310 264, 290 208, 272 168 C275 145, 280 120, 286 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (isRanglan) {
      sleevesPaths = `
        <!-- Manga Ranglan Izquierda (Hombro completo desde el cuello y brazo anatómico) -->
        <path class="hoodie-part" data-part="mangas_ranglan" d="M152 82 C136 83, 122 86, 114 94 C84 120, 50 188, 36 300 Q55 308, 74 313 C90 264, 110 208, 128 168 C136 138, 144 110, 152 82 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Manga Ranglan Derecha (Hombro completo desde el cuello y brazo anatómico) -->
        <path class="hoodie-part" data-part="mangas_ranglan" d="M248 82 C264 83, 278 86, 286 94 C316 120, 350 188, 364 300 Q345 308, 326 313 C310 264, 290 208, 272 168 C264 138, 256 110, 248 82 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else {
      sleevesPaths = `
        <!-- Mangas Regulares Anatómicas (Sisa curva realista) -->
        <path class="hoodie-part" data-part="mangas" d="M114 94 C84 120, 50 188, 36 300 Q55 308, 74 313 C90 264, 110 208, 128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="mangas" d="M286 94 C316 120, 350 188, 364 300 Q345 308, 326 313 C310 264, 290 208, 272 168 C275 145, 280 120, 286 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    }

    // Franja en mangas para Polo con 2 cortes (Curvada perpendicularmente al eje del brazo)
    if (subId.includes('manga_2cortes') || (isPolo && isRanglan)) {
      sleevesPaths += `
        <!-- Franja decorativa anatómica en mangas -->
        <path class="hoodie-part" data-part="manga_franja" d="M70 162 Q97 171, 124 178 C120 188, 115 198, 111 208 Q84 201, 59 192 C62 181, 66 171, 70 162 Z" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="manga_franja" d="M330 162 Q303 171, 276 178 C280 188, 285 198, 289 208 Q316 201, 341 192 C338 181, 334 171, 330 162 Z" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>
      `;
    }

    // Puños acanalados elásticos (Cilindros paralelos perpendiculares al antebrazo)
    let cuffLines = '';
    if (hasRibLines) {
      if (isDoubleLine) {
        cuffLines = `
          <path class="hoodie-part" data-part="lineas_rib" d="M35 305.5 Q53.5 313, 71.5 318" stroke="#f8fafc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path class="hoodie-part" data-part="lineas_rib" d="M34 311.5 Q51.5 319, 69 324" stroke="#f8fafc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path class="hoodie-part" data-part="lineas_rib" d="M365 305.5 Q346.5 313, 328.5 318" stroke="#f8fafc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path class="hoodie-part" data-part="lineas_rib" d="M366 311.5 Q348.5 319, 331 324" stroke="#f8fafc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        `;
      } else {
        cuffLines = `
          <path class="hoodie-part" data-part="lineas_rib" d="M34.5 308.5 Q52.5 316, 70.5 321" stroke="#f8fafc" stroke-width="2.3" fill="none" stroke-linecap="round"/>
          <path class="hoodie-part" data-part="lineas_rib" d="M365.5 308.5 Q347.5 316, 329.5 321" stroke="#f8fafc" stroke-width="2.3" fill="none" stroke-linecap="round"/>
        `;
      }
    }

    const cuffs = `
      <!-- Puño Izquierdo Recto y Anatómico -->
      <g>
        <path class="hoodie-part" data-part="${ribPartKey}" d="M36 300 L33 317 Q50 324, 67 329 L74 313 Q55 308, 36 300 Z" stroke="#1e293b" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M34.5 308.5 Q52.5 316, 70.5 321" stroke="rgba(0,0,0,0.18)" stroke-width="1" stroke-dasharray="2 1.5" fill="none"/>
      </g>
      <!-- Puño Derecho Recto y Anatómico -->
      <g>
        <path class="hoodie-part" data-part="${ribPartKey}" d="M364 300 L367 317 Q350 324, 333 329 L326 313 Q345 308, 364 300 Z" stroke="#1e293b" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M365.5 308.5 Q347.5 316, 329.5 321" stroke="rgba(0,0,0,0.18)" stroke-width="1" stroke-dasharray="2 1.5" fill="none"/>
      </g>
      ${cuffLines}
    `;

    // B. TORSO REALISTA SEGÚN SUBMODELO (Caída de hombros natural 148,82 -> 114,94 y sisa curva hasta 128,168)
    if (subId.includes('franja_pecho')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_sup" d="M148 82 C175 90, 225 90, 252 82 L286 94 C281 110, 278 125, 275 140 C225 146, 175 146, 125 140 C122 125, 119 110, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="franja_pecho" d="M125 140 C175 146, 225 146, 275 140 C273 152, 272 162, 272 168 L272 195 C225 201, 175 201, 128 195 L128 168 C128 162, 127 152, 125 140 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M128 195 C175 201, 225 201, 272 195 C272 238, 271 285, 268 325 C225 332, 175 332, 132 325 C129 285, 128 238, 128 195 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('franja_horizontal') || (subId.includes('corte_horizontal') && subId.includes('polo'))) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_sup" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 118, 275 144, 272 168 C225 174, 175 174, 128 168 C125 144, 120 118, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="franja_central" d="M128 168 C175 174, 225 174, 272 168 L271 218 C225 224, 175 224, 129 218 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M129 218 C175 224, 225 224, 271 218 C271 255, 270 295, 268 325 C225 332, 175 332, 132 325 C130 295, 129 255, 129 218 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('doble_franja')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_sup" d="M148 82 C175 90, 225 90, 252 82 L286 94 C281 110, 278 125, 275 138 C225 144, 175 144, 125 138 C122 125, 119 110, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="franja_1" d="M125 138 C175 144, 225 144, 275 138 C273 150, 272 160, 272 172 C225 178, 175 178, 128 172 C128 160, 127 150, 125 138 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="franja_2" d="M128 172 C175 178, 225 178, 272 172 L272 208 C225 214, 175 214, 128 208 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M128 208 C175 214, 225 214, 272 208 C272 245, 271 285, 268 325 C225 332, 175 332, 132 325 C129 285, 128 245, 128 208 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('franja_diagonal')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_sup" d="M148 82 C175 90, 225 90, 252 82 L286 94 C282 108, 279 120, 277 132 L128 176 L128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="franja_diagonal" d="M128 176 L277 132 C274 146, 272 158, 272 168 L272 176 L129 220 C128 205, 128 190, 128 176 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M129 220 L272 176 C272 225, 271 275, 268 325 C225 332, 175 332, 132 325 C129 285, 129 250, 129 220 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('diagonal_triangulo')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_triangulo" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 120, 275 145, 272 168 L272 185 L124 135 C121 120, 118 106, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M124 135 L272 185 C272 230, 271 280, 268 325 C225 332, 175 332, 132 325 C129 282, 127 222, 128 168 C127 157, 126 146, 124 135 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('diagonal')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_diagonal" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 120, 275 145, 272 168 L272 180 L123 130 C120 116, 117 104, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M123 130 L272 180 C272 225, 271 275, 268 325 C225 332, 175 332, 132 325 C129 282, 127 222, 128 168 C127 156, 125 143, 123 130 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('zigzag')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_zigzag" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 118, 276 142, 273 160 L236 182 L200 160 L164 182 L127 160 C124 142, 120 118, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M127 160 L164 182 L200 160 L236 182 L273 160 L272 168 C273 222, 272 282, 268 325 C225 332, 175 332, 132 325 C128 282, 127 222, 128 168 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('punta_v')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_v" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 120, 275 145, 272 168 L200 216 L128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M128 168 L200 216 L272 168 C273 222, 272 282, 268 325 C225 332, 175 332, 132 325 C128 282, 127 222, 128 168 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('corte_bolsillo')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_sup" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 120, 275 145, 272 168 C272 195, 272 220, 271 242 L129 242 C128 220, 128 195, 128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M129 242 L271 242 C271 272, 270 300, 268 325 C225 332, 175 332, 132 325 C130 300, 129 272, 129 242 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('corte_superior') || subId.includes('corte_pecho') || (subId.includes('corte_horizontal') && !subId.includes('polo'))) {
      bodyPaths = `
        <path class="hoodie-part" data-part="pecho_sup" d="M148 82 C175 90, 225 90, 252 82 L286 94 C281 112, 277 130, 274 148 C225 154, 175 154, 126 148 C123 130, 119 112, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="cuerpo_inf" d="M126 148 C175 154, 225 154, 274 148 L272 168 C273 222, 272 282, 268 325 C225 332, 175 332, 132 325 C128 282, 127 222, 128 168 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (subId.includes('bicolor')) {
      bodyPaths = `
        <path class="hoodie-part" data-part="mitad_izq" d="M148 82 C165 88, 185 90, 200 90 L200 330 C175 330, 150 328, 132 325 C128 282, 127 222, 128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path class="hoodie-part" data-part="mitad_der" d="M200 90 C215 90, 235 88, 252 82 L286 94 C280 120, 275 145, 272 168 C273 222, 272 282, 268 325 C250 328, 225 330, 200 330 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else if (isRanglan) {
      // Torso con corte diagonal Ranglan desde el cuello/capucha hasta las axilas
      bodyPaths = `
        <path class="hoodie-part" data-part="torso" d="M152 82 C175 90, 225 90, 248 82 C256 110, 264 138, 272 168 C273 222, 272 282, 268 325 C225 332, 175 332, 132 325 C128 282, 127 222, 128 168 C136 138, 144 110, 152 82 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    } else {
      // Regular / Básico con caída de hombros anatómica y sisa curva realista
      bodyPaths = `
        <path class="hoodie-part" data-part="torso" d="M148 82 C175 90, 225 90, 252 82 L286 94 C280 120, 275 145, 272 168 C273 222, 272 282, 268 325 C225 332, 175 332, 132 325 C128 282, 127 222, 128 168 C125 145, 120 120, 114 94 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    }

    // Pretina de cintura (rib elástico con curvatura natural paralela)
    let waistLines = '';
    if (hasRibLines) {
      if (isDoubleLine) {
        waistLines = `
          <path class="hoodie-part" data-part="lineas_rib" d="M133 334 C175 341, 225 341, 267 334" stroke="#f8fafc" stroke-width="1.9" fill="none"/>
          <path class="hoodie-part" data-part="lineas_rib" d="M133.5 343 C175 350, 225 350, 266.5 343" stroke="#f8fafc" stroke-width="1.9" fill="none"/>
        `;
      } else {
        waistLines = `
          <path class="hoodie-part" data-part="lineas_rib" d="M133 338.5 C175 345.5, 225 345.5, 267 338.5" stroke="#f8fafc" stroke-width="2.4" fill="none"/>
        `;
      }
    }

    const waistband = `
      <g>
        <path class="hoodie-part" data-part="${ribPartKey}" d="M132 325 C175 332, 225 332, 268 325 L266 352 C225 359, 175 359, 134 352 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M138 338.5 C175 345, 225 345, 262 338.5" stroke="rgba(0,0,0,0.18)" stroke-width="1.1" stroke-dasharray="3 1.5" fill="none"/>
      </g>
      ${waistLines}
    `;

    // C. DETALLES REALISTAS (Gorro 3D proporcionado, Bolsillo Canguro unido a pretina, Cierres, Cuellos)
    if (isFront) {
      if (hasHood) {
        detailsPaths += `
          <!-- Capucha Exterior Frontal con Volumen 3D y Encuentro Limpio en el Escote -->
          <path class="hoodie-part" data-part="gorro_ext" d="M148 82 C136 42, 162 17, 200 16 C238 17, 264 42, 252 82 C240 92, 220 96, 200 96 C180 96, 160 92, 148 82 Z" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
          <!-- Forro Interior de Capucha con Costura Central y Profundidad -->
          <path class="hoodie-part" data-part="gorro_int" d="M160 78 C154 44, 174 25, 200 25 C226 25, 246 44, 240 78 C228 89, 214 93, 200 93 C186 93, 172 89, 160 78 Z" stroke="#1e293b" stroke-width="1.5" stroke-linejoin="round"/>
          <line x1="200" y1="25" x2="200" y2="93" stroke="rgba(0,0,0,0.18)" stroke-width="1.2"/>
          <path d="M162 76 C178 90, 222 90, 238 76 C226 91, 174 91, 162 76 Z" fill="rgba(0,0,0,0.22)" style="pointer-events: none;"/>
          <!-- Cruce de Costura Frontal de la Capucha -->
          <path d="M188 95 L200 88 L212 95" stroke="rgba(0,0,0,0.28)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        `;
        // Ojetillos y cordones solo en modelos que contemplan cordón en catálogo
        if (cat !== 'americano') {
          detailsPaths += `
            <circle cx="185" cy="91" r="3" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
            <circle cx="215" cy="91" r="3" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
            <path class="hoodie-part" data-part="cordon" d="M185 91 C182 124, 179 148, 182 170" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" fill="none"/>
            <rect x="179.5" y="167" width="5" height="9" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
            <path class="hoodie-part" data-part="cordon" d="M215 91 C218 124, 221 148, 218 170" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" fill="none"/>
            <rect x="215.5" y="167" width="5" height="9" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="0.8"/>
          `;
        }
      } else if (isAmericano) {
        let collarLines = '';
        if (hasRibLines) {
          if (isDoubleLine) {
            collarLines = `
              <path class="hoodie-part" data-part="lineas_rib" d="M155 77 C168 95, 183 99.5, 196 99.5" stroke="#f8fafc" stroke-width="1.6" fill="none" stroke-linecap="round"/>
              <path class="hoodie-part" data-part="lineas_rib" d="M151 80 C165 101, 181 105, 194 105" stroke="#f8fafc" stroke-width="1.6" fill="none" stroke-linecap="round"/>
              <path class="hoodie-part" data-part="lineas_rib" d="M245 77 C232 95, 217 99.5, 204 99.5" stroke="#f8fafc" stroke-width="1.6" fill="none" stroke-linecap="round"/>
              <path class="hoodie-part" data-part="lineas_rib" d="M249 80 C235 101, 219 105, 206 105" stroke="#f8fafc" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            `;
          } else {
            collarLines = `
              <path class="hoodie-part" data-part="lineas_rib" d="M153 78.5 C167 98, 182 102, 195 102" stroke="#f8fafc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
              <path class="hoodie-part" data-part="lineas_rib" d="M247 78.5 C233 98, 218 102, 205 102" stroke="#f8fafc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            `;
          }
        }
        detailsPaths += `
          <!-- Interior posterior del cuello Americano -->
          <path class="hoodie-part" data-part="cuello_pretinas" d="M158 75 C178 68, 222 68, 242 75 L238 92 C218 98, 182 98, 162 92 Z" stroke="#1e293b" stroke-width="1.6"/>
          <path d="M158 75 C178 68, 222 68, 242 75 L238 92 C218 98, 182 98, 162 92 Z" fill="rgba(0,0,0,0.28)" style="pointer-events: none;"/>
          <!-- Cuello Rib Clásico Deportivo Americano (Banda simétrica con abertura en V) -->
          <path class="hoodie-part" data-part="cuello_pretinas" d="M148 82 C164 104, 181 109, 193 109 L197 96 C184 94, 170 89, 158 75 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
          <path class="hoodie-part" data-part="cuello_pretinas" d="M252 82 C236 104, 219 109, 207 109 L203 96 C216 94, 230 89, 242 75 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
          ${collarLines}
        `;
      } else if (isPolo) {
        detailsPaths += `
          <!-- Interior posterior del cuello Polo -->
          <path d="M158 75 C178 69, 222 69, 242 75 C228 95, 172 95, 158 75 Z" fill="rgba(0,0,0,0.28)" stroke="#1e293b" stroke-width="1.5"/>
          <!-- Cuello Rib Clásico Deportivo Polo (Banda circular de grosor uniforme) -->
          <path class="hoodie-part" data-part="cuello_rib" d="M148 82 C168 108, 232 108, 252 82 L242 74 C225 95, 175 95, 158 74 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M153 78.5 C172 101, 228 101, 247 78.5" stroke="rgba(255,255,255,0.32)" stroke-width="1.2" stroke-dasharray="3 2" fill="none"/>
        `;
      } else if (isNeck) {
        detailsPaths += `
          <!-- Interior sombreado del cuello alto -->
          <path d="M158 50 C185 45, 215 45, 242 50 C220 56, 180 56, 158 50 Z" fill="rgba(0,0,0,0.28)"/>
          <!-- Cuello Alto Anatómico con Cierre 1/4 -->
          <path class="hoodie-part" data-part="cuello_alto" d="M152 82 C175 90, 225 90, 248 82 L242 50 C215 46, 185 46, 158 50 Z" stroke="#1e293b" stroke-width="1.9" stroke-linejoin="round"/>
          <line x1="200" y1="48" x2="200" y2="140" stroke="rgba(15,23,42,0.45)" stroke-width="5.5" stroke-linecap="round"/>
          <line class="hoodie-part" data-part="cierre" x1="200" y1="49" x2="200" y2="138" stroke="#cbd5e1" stroke-width="3.2" stroke-dasharray="3 1.5"/>
          <polygon points="196.5,54 203.5,54 202,63 198,63" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>
          <!-- Bolsillos laterales ergonómicos con vivo y cierre -->
          <g class="hoodie-part" data-part="bolsillos_laterales">
            <path d="M140 245 L149 247 L143 305 L134 303 Z" stroke="#1e293b" stroke-width="1.4" stroke-linejoin="round"/>
            <line x1="144" y1="248" x2="139" y2="302" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="2 1.5"/>
            <path d="M260 245 L251 247 L257 305 L266 303 Z" stroke="#1e293b" stroke-width="1.4" stroke-linejoin="round"/>
            <line x1="256" y1="248" x2="261" y2="302" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="2 1.5"/>
          </g>
        `;
      }

      if (hasPocket) {
        if (isFullZip) {
          detailsPaths += `
            <!-- Bolsillos divididos Zipper unidos limpiamente a la pretina -->
            <path class="hoodie-part" data-part="bolsillos_div" d="M152 242 L196 242 L196 329.5 C174 329, 152 327.5, 136 325.5 L136 312 C140 282, 146 258, 152 248 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
            <path class="hoodie-part" data-part="bolsillos_div" d="M248 242 L204 242 L204 329.5 C226 329, 248 327.5, 264 325.5 L264 312 C260 282, 254 258, 248 248 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M152 248 C146 260, 140 284, 137 312" stroke="rgba(255,255,255,0.28)" stroke-width="1.2" stroke-dasharray="2 1.5" fill="none"/>
            <path d="M248 248 C254 260, 260 284, 263 312" stroke="rgba(255,255,255,0.28)" stroke-width="1.2" stroke-dasharray="2 1.5" fill="none"/>
            <!-- Cierre Frontal Completo Metálico desde el escote hasta el borde inferior de la pretina -->
            <line x1="200" y1="96" x2="200" y2="356.5" stroke="rgba(15,23,42,0.45)" stroke-width="5.5"/>
            <line class="hoodie-part" data-part="cierre_full" x1="200" y1="96" x2="200" y2="356.5" stroke="#e2e8f0" stroke-width="3.2" stroke-dasharray="4 1.5"/>
            <polygon points="196.5,104 203.5,104 202,113 198,113" fill="#f8fafc" stroke="#334155" stroke-width="1"/>
          `;
        } else {
          detailsPaths += `
            <!-- Sombra suave bajo el bolsillo canguro -->
            <path d="M138 324 C175 331, 225 331, 262 324 C255 329, 145 329, 138 324 Z" fill="rgba(0,0,0,0.22)" filter="url(#softBlur)"/>
            <!-- Bolsillo Canguro 3D con Entradas Curvas y Base Unida a la Pretina -->
            <path class="hoodie-part" data-part="bolsillo" d="M152 242 C175 244, 225 244, 248 242 L248 249 C255 260, 261 285, 264 313 L264 325.5 C225 331.5, 175 331.5, 136 325.5 L136 313 C139 285, 145 260, 152 249 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M152 249 C146 262, 140 286, 137 313" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-dasharray="2 1.5" fill="none"/>
            <path d="M248 249 C254 262, 260 286, 263 313" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-dasharray="2 1.5" fill="none"/>
          `;
        }
      }

      if (isAmericano) {
        detailsPaths += `
          <!-- Tira de Broches Tipo Béisbol Americano (Alineada del escote al borde inferior de la pretina) -->
          <path class="hoodie-part" data-part="franja_botones" d="M193 96 L193 356.5 C197.5 357, 202.5 357, 207 356.5 L207 96 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Broches Metálicos con Brillo -->
          <circle class="hoodie-part" data-part="broches" cx="200" cy="115" r="4.3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>
          <circle class="hoodie-part" data-part="broches" cx="200" cy="160" r="4.3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>
          <circle class="hoodie-part" data-part="broches" cx="200" cy="205" r="4.3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>
          <circle class="hoodie-part" data-part="broches" cx="200" cy="250" r="4.3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>
          <circle class="hoodie-part" data-part="broches" cx="200" cy="295" r="4.3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>
          <circle class="hoodie-part" data-part="broches" cx="200" cy="340" r="4.3" fill="#f8fafc" stroke="#334155" stroke-width="1.2"/>
        `;
      }
    } else {
      // VISTA ESPALDA
      if (hasHood) {
        detailsPaths += `
          <!-- Capucha Vista Posterior Proporcionada con Costura Central y Pliegue Natural -->
          <path class="hoodie-part" data-part="gorro_ext" d="M148 82 C136 42, 162 17, 200 16 C238 17, 264 42, 252 82 C245 102, 224 112, 200 112 C176 112, 155 102, 148 82 Z" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
          <line x1="200" y1="16" x2="200" y2="112" stroke="rgba(0,0,0,0.22)" stroke-width="1.4"/>
          <path d="M166 88 C184 100, 216 100, 234 88" stroke="rgba(0,0,0,0.24)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        `;
      } else if (isAmericano) {
        let collarLinesBack = '';
        if (hasRibLines) {
          if (isDoubleLine) {
            collarLinesBack = `
              <path class="hoodie-part" data-part="lineas_rib" d="M153 74.5 C176 84, 224 84, 247 74.5" stroke="#f8fafc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
              <path class="hoodie-part" data-part="lineas_rib" d="M151 78.5 C176 88, 224 88, 249 78.5" stroke="#f8fafc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            `;
          } else {
            collarLinesBack = `
              <path class="hoodie-part" data-part="lineas_rib" d="M152 76.5 C176 86, 224 86, 248 76.5" stroke="#f8fafc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            `;
          }
        }
        detailsPaths += `
          <path class="hoodie-part" data-part="cuello_pretinas" d="M148 82 C175 92, 225 92, 252 82 L244 70 C222 79, 178 79, 156 70 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
          ${collarLinesBack}
        `;
      } else if (isPolo) {
        detailsPaths += `
          <path class="hoodie-part" data-part="cuello_rib" d="M148 82 C175 92, 225 92, 252 82 L244 70 C222 79, 178 79, 156 70 Z" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        `;
      } else if (isNeck) {
        detailsPaths += `
          <path class="hoodie-part" data-part="cuello_alto" d="M152 82 C175 90, 225 90, 248 82 L242 50 C215 46, 185 46, 158 50 Z" stroke="#1e293b" stroke-width="1.9" stroke-linejoin="round"/>
        `;
      }
    }

    // D. CAPA DE SOMBRAS, COSTURAS Y VOLUMEN DE TELA REALISTA
    if (isRanglan) {
      shadingPaths = `
        <!-- Pespunte doble deportivo a lo largo del corte diagonal Ranglan -->
        <path d="M150 84 C142 111, 134 138, 126 167" stroke="rgba(255,255,255,0.22)" stroke-width="1.3" stroke-dasharray="3 2" fill="none" stroke-linecap="round"/>
        <path d="M250 84 C258 111, 266 138, 274 167" stroke="rgba(255,255,255,0.22)" stroke-width="1.3" stroke-dasharray="3 2" fill="none" stroke-linecap="round"/>

        <!-- Sombra lateral bajo las axilas y costados del torso -->
        <path d="M128 168 C132 195, 134 230, 135 270 C136 298, 135 315, 132 325 C129 300, 127 240, 128 168 Z" fill="rgba(0,0,0,0.14)"/>
        <path d="M272 168 C268 195, 266 230, 265 270 C264 298, 265 315, 268 325 C271 300, 273 240, 272 168 Z" fill="rgba(0,0,0,0.14)"/>

        <!-- Sombra suave en el interior de los brazos -->
        <path d="M128 168 C110 208, 90 264, 74 313 L69 311 C86 262, 106 206, 125 166 Z" fill="rgba(0,0,0,0.1)"/>
        <path d="M272 168 C290 208, 310 264, 326 313 L331 311 C314 262, 294 206, 275 166 Z" fill="rgba(0,0,0,0.1)"/>

        <!-- Pliegues de flexión en los codos -->
        <path d="M58 222 C66 232, 82 235, 92 228" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <path d="M342 222 C334 232, 318 235, 308 228" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" fill="none" stroke-linecap="round"/>

        <!-- Arrugas suaves sobre la pretina de la cintura -->
        <path d="M145 320 C155 316, 168 318, 175 322" stroke="rgba(0,0,0,0.16)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <path d="M225 322 C232 318, 245 316, 255 320" stroke="rgba(0,0,0,0.16)" stroke-width="1.2" fill="none" stroke-linecap="round"/>

        <!-- Brillo sutil de tela en la caída de hombros ranglan -->
        <path d="M116 96 C126 88, 138 85, 149 84" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M251 84 C262 85, 274 88, 284 96" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" stroke-linecap="round"/>
      `;
    } else {
      shadingPaths = `
        <!-- Pespunte sutil en la sisa de los hombros -->
        <path d="M116 95 C122 120, 127 145, 130 167" stroke="rgba(255,255,255,0.18)" stroke-width="1.2" stroke-dasharray="3 2" fill="none" stroke-linecap="round"/>
        <path d="M284 95 C278 120, 273 145, 270 167" stroke="rgba(255,255,255,0.18)" stroke-width="1.2" stroke-dasharray="3 2" fill="none" stroke-linecap="round"/>

        <!-- Sombra debajo de las axilas y en el torso lateral -->
        <path d="M128 168 C132 195, 134 230, 135 270 C136 298, 135 315, 132 325 C129 300, 127 240, 128 168 Z" fill="rgba(0,0,0,0.14)"/>
        <path d="M272 168 C268 195, 266 230, 265 270 C264 298, 265 315, 268 325 C271 300, 273 240, 272 168 Z" fill="rgba(0,0,0,0.14)"/>

        <!-- Sombra suave en el interior de los brazos -->
        <path d="M128 168 C110 208, 90 264, 74 313 L69 311 C86 262, 106 206, 125 166 Z" fill="rgba(0,0,0,0.1)"/>
        <path d="M272 168 C290 208, 310 264, 326 313 L331 311 C314 262, 294 206, 275 166 Z" fill="rgba(0,0,0,0.1)"/>

        <!-- Pliegues de flexión en los codos -->
        <path d="M58 222 C66 232, 82 235, 92 228" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <path d="M342 222 C334 232, 318 235, 308 228" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" fill="none" stroke-linecap="round"/>

        <!-- Arrugas suaves sobre la pretina de la cintura -->
        <path d="M145 320 C155 316, 168 318, 175 322" stroke="rgba(0,0,0,0.16)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <path d="M225 322 C232 318, 245 316, 255 320" stroke="rgba(0,0,0,0.16)" stroke-width="1.2" fill="none" stroke-linecap="round"/>

        <!-- Brillo sutil de tela en la caída de hombros -->
        <path d="M117 95 L146 84" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M254 84 L283 95" stroke="rgba(255,255,255,0.16)" stroke-width="2" fill="none" stroke-linecap="round"/>
      `;
    }

    return `
      <svg class="hoodie-svg" viewBox="0 0 400 370" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4"/>
          </filter>
        </defs>

        <!-- Capa 1: Mangas -->
        <g id="layer-sleeves">${sleevesPaths}</g>
        <!-- Capa 2: Puños -->
        <g id="layer-cuffs">${cuffs}</g>
        <!-- Capa 3: Torso Base -->
        <g id="layer-body">${bodyPaths}</g>
        <!-- Capa 4: Pretina Inferior -->
        <g id="layer-waistband">${waistband}</g>
        <!-- Capa 5: Detalles Específicos del Modelo (Gorro, Bolsillo, Broches) -->
        <g id="layer-details">${detailsPaths}</g>
        <!-- Capa 6: Sombras y Volumen de Tela Textil Realista -->
        <g id="layer-shading" style="pointer-events: none;">${shadingPaths}</g>

        <!-- Capa 7: Textos y Logos Dinámicos -->
        <g id="layer-overlays-${opts.view}">
          <g id="layer-images-${opts.view}"></g>
          <g id="layer-texts-${opts.view}"></g>
        </g>
      </svg>
    `;
  }

  // -------------------------------------------------------------------------
  // 10. SINCRONIZACIÓN DE COLORES EN EL SVG
  // -------------------------------------------------------------------------
  function updateSvgColors() {
    const allSvgParts = document.querySelectorAll('#frontSvgContainer .hoodie-part, #backSvgContainer .hoodie-part');
    allSvgParts.forEach(el => {
      const partKey = el.getAttribute('data-part');
      let assignedHex = state.colors[partKey];

      // Herencia de color si pertenece al conjunto cuello_pretinas
      if (!assignedHex) {
        if ((partKey === 'pretina_punos' || partKey === 'cuello_rib') && state.colors['cuello_pretinas']) {
          assignedHex = state.colors['cuello_pretinas'];
        } else if (partKey === 'cuello_pretinas' && state.colors['pretina_punos']) {
          assignedHex = state.colors['pretina_punos'];
        }
      }
      assignedHex = assignedHex || '#162238';

      // Si es una línea o trazo sin relleno, pintar el trazo; de lo contrario el relleno
      if (el.tagName.toLowerCase() === 'line' || (el.getAttribute('fill') === 'none' && el.getAttribute('stroke') && el.getAttribute('stroke') !== 'none')) {
        el.style.stroke = assignedHex;
      } else {
        el.style.fill = assignedHex;
      }

      // Resaltar si es la parte activa (o si forma parte del conjunto activo)
      const isThisActive = (partKey === state.activePart) ||
        (state.activePart === 'cuello_pretinas' && (partKey === 'pretina_punos' || partKey === 'cuello_rib')) ||
        (state.activePart === 'pretina_punos' && partKey === 'cuello_pretinas');

      if (isThisActive) {
        el.classList.add('active-selected-part');
      } else {
        el.classList.remove('active-selected-part');
      }
    });
  }

  // -------------------------------------------------------------------------
  // 11. CLICK DIRECTO EN LAS PIEZAS DEL SVG
  // -------------------------------------------------------------------------
  function attachSvgPartListeners() {
    const parts = document.querySelectorAll('#frontSvgContainer .hoodie-part, #backSvgContainer .hoodie-part');
    parts.forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        let partKey = el.getAttribute('data-part');
        if (!partKey) return;

        // Verificar si la parte existe directamente en las opciones del dropdown
        const availableOptions = Array.from(elements.partSelectorDropdown.options).map(o => o.value);
        
        if (!availableOptions.includes(partKey)) {
          // Mapeos inteligentes para que nunca quede en blanco
          if ((partKey === 'pretina_punos' || partKey === 'cuello_rib') && availableOptions.includes('cuello_pretinas')) {
            partKey = 'cuello_pretinas';
          } else if (partKey === 'cuello_pretinas' && availableOptions.includes('pretina_punos')) {
            partKey = 'pretina_punos';
          } else if ((partKey === 'manga_izq' || partKey === 'manga_der') && availableOptions.includes('mangas')) {
            partKey = 'mangas';
          } else if (partKey === 'mangas_ranglan' && availableOptions.includes('mangas')) {
            partKey = 'mangas';
          } else if (partKey === 'mangas' && availableOptions.includes('mangas_ranglan')) {
            partKey = 'mangas_ranglan';
          } else if ((partKey === 'mitad_izq' || partKey === 'mitad_der') && availableOptions.includes('torso')) {
            partKey = 'torso';
          }
        }

        // Si la parte aún no está en el dropdown, fallback a la primera opción válida
        if (!availableOptions.includes(partKey) && availableOptions.length > 0) {
          partKey = availableOptions[0];
        }

        state.activePart = partKey;
        elements.partSelectorDropdown.value = partKey;

        // Al hacer clic directo en la pieza, aplicar el color seleccionado actualmente a esta pieza
        applyColor(state.selectedColorHex);
        showToast(`Pieza seleccionada: ${PART_LABELS[partKey] || partKey}`);
      });
    });
  }

  // -------------------------------------------------------------------------
  // 12. TEXTOS Y BORDADOS DINÁMICOS CON TAMAÑO Y ARRASTRE
  // -------------------------------------------------------------------------
  function makeSvgDraggable(element, onDrag) {
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    function getPointerSvgPoint(e, svg) {
      const pt = svg.createSVGPoint();
      if (e.touches && e.touches.length > 0) {
        pt.x = e.touches[0].clientX;
        pt.y = e.touches[0].clientY;
      } else {
        pt.x = e.clientX;
        pt.y = e.clientY;
      }
      return pt.matrixTransform(svg.getScreenCTM().inverse());
    }

    function onStart(e) {
      const svg = element.ownerSVGElement;
      if (!svg) return;
      isDragging = true;
      const pt = getPointerSvgPoint(e, svg);
      startX = pt.x;
      startY = pt.y;

      function onMove(ev) {
        if (!isDragging) return;
        ev.preventDefault();
        const curPt = getPointerSvgPoint(ev, svg);
        const dx = curPt.x - startX;
        const dy = curPt.y - startY;
        startX = curPt.x;
        startY = curPt.y;
        onDrag(dx, dy);
      }

      function onEnd() {
        if (!isDragging) return;
        isDragging = false;
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onEnd);
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('touchend', onEnd);
      }

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onEnd);
    }

    element.addEventListener('mousedown', onStart);
    element.addEventListener('touchstart', onStart, { passive: false });
  }

  // -------------------------------------------------------------------------
  // 12. GESTIÓN MULTICAPA DE TEXTOS E IMÁGENES
  // -------------------------------------------------------------------------
  function getActiveText() {
    return state.texts.find(t => t.id === state.activeTextId) || state.texts[0] || null;
  }

  function renderTextList() {
    if (!elements.textLayersList) return;
    elements.textLayersList.innerHTML = '';

    if (state.texts.length === 0) {
      elements.textLayersList.innerHTML = `<div class="layers-empty-hint">Sin textos en el polerón. Presiona "➕ Agregar Texto" para añadir bordados.</div>`;
      if (elements.activeTextEditor) elements.activeTextEditor.style.display = 'none';
      return;
    }

    if (elements.activeTextEditor) elements.activeTextEditor.style.display = 'block';

    const activeItem = getActiveText();
    if (!activeItem && state.texts.length > 0) {
      state.activeTextId = state.texts[0].id;
    }

    state.texts.forEach((item) => {
      const card = document.createElement('div');
      card.className = `layer-item-card ${item.id === state.activeTextId ? 'active' : ''}`;
      card.setAttribute('data-id', item.id);

      const isEspalda = item.view === 'espalda';
      const icon = item.isNick ? '#' : '🔤';

      card.innerHTML = `
        <div class="layer-card-left">
          <span>${icon}</span>
          <span class="layer-card-title">${item.text || '(Texto vacío)'}</span>
          <span class="layer-card-badge ${isEspalda ? 'espalda' : ''}">${isEspalda ? 'Espalda' : 'Frente'}</span>
        </div>
        <button type="button" class="layer-btn-delete" title="Eliminar texto">✕</button>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.layer-btn-delete')) return;
        state.activeTextId = item.id;
        revealLayer(item.view);
        renderTextList();
        renderActiveTextEditor();
        updateTextOverlays();
      });

      const delBtn = card.querySelector('.layer-btn-delete');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          deleteText(item.id);
        });
      }

      elements.textLayersList.appendChild(card);
    });

    renderActiveTextEditor();
  }

  function renderActiveTextEditor() {
    const item = getActiveText();
    if (!item || !elements.activeTextEditor) return;

    if (elements.activeTextEditorTitle) {
      elements.activeTextEditorTitle.textContent = `Editar: ${item.text || 'Texto'}`;
    }

    if (elements.inputTextContent) {
      elements.inputTextContent.value = item.text || '';
    }

    if (elements.btnTextTargetFrente && elements.btnTextTargetEspalda) {
      elements.btnTextTargetFrente.classList.toggle('active', item.view === 'frente');
      elements.btnTextTargetEspalda.classList.toggle('active', item.view === 'espalda');
    }

    if (elements.btnPosPechoIzq) {
      elements.btnPosPechoIzq.style.display = item.view === 'espalda' ? 'none' : '';
    }
    if (elements.btnPosPechoDer) {
      elements.btnPosPechoDer.style.display = item.view === 'espalda' ? 'none' : '';
    }

    const textPos = item.posPreset || (
      (item.view === 'frente' && item.x === 240 && item.y === 145) ? 'pecho_izq' :
      (item.view === 'frente' && item.x === 160 && item.y === 145) ? 'pecho_der' :
      (item.y === 125) ? 'arriba' :
      (item.y === 235) ? 'abajo' : 'centro'
    );
    if (elements.btnPosArriba) elements.btnPosArriba.classList.toggle('active', textPos === 'arriba');
    if (elements.btnPosCentro) elements.btnPosCentro.classList.toggle('active', textPos === 'centro');
    if (elements.btnPosAbajo) elements.btnPosAbajo.classList.toggle('active', textPos === 'abajo');
    if (elements.btnPosPechoIzq) elements.btnPosPechoIzq.classList.toggle('active', textPos === 'pecho_izq');
    if (elements.btnPosPechoDer) elements.btnPosPechoDer.classList.toggle('active', textPos === 'pecho_der');

    if (elements.btnTextStyleNormal && elements.btnTextStyleNick) {
      elements.btnTextStyleNormal.classList.toggle('active', !item.isNick);
      elements.btnTextStyleNick.classList.toggle('active', !!item.isNick);
    }

    if (elements.sliderTextSize) {
      elements.sliderTextSize.value = item.size;
    }
    if (elements.labelValTextSize) {
      elements.labelValTextSize.textContent = `${item.size}px`;
    }

    const rot = item.rotation || 0;
    if (elements.sliderTextRotate) {
      elements.sliderTextRotate.value = rot;
    }
    if (elements.labelValTextRotate) {
      elements.labelValTextRotate.textContent = `${rot}°`;
    }

    if (elements.fontOptionBtns) {
      elements.fontOptionBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-font') === item.font);
      });
    }

    if (elements.inputTextColor) {
      elements.inputTextColor.value = item.color || '#ffffff';
    }
  }

  // Al editar una capa oculta, muestra su cara sin alterar la vista doble.
  function revealLayer(view) {
    if (state.activeView !== 'ambos' && state.activeView !== view) {
      document.querySelector('.view-pill-btn[data-view="' + view + '"]').click();
    }
  }

  // Busca espacio en el torso sin desplazar las capas que ya colocó el usuario.
  function initialLayerY(view, size, positions) {
    const layers = [...state.texts, ...state.images].filter(layer => layer.view === view);
    return positions.find(y => layers.every(layer =>
      Math.abs(layer.y - y) >= (layer.size + size) / 2 + 6
    )) ?? positions[0];
  }

  function addNewText() {
    const view = state.activeView === 'espalda' ? 'espalda' : 'frente';
    const newId = 't_' + Date.now();
    const newText = {
      id: newId,
      text: 'NUEVO TEXTO',
      view,
      x: 200,
      y: initialLayerY(view, 20, [155, 235, 195, 275, 305]),
      size: 20,
      font: "'Plus Jakarta Sans', sans-serif",
      color: '#ffffff',
      isNick: false
    };
    state.texts.push(newText);
    state.activeTextId = newId;
    renderTextList();
    updateTextOverlays();
    showToast('Nuevo texto agregado al polerón');
  }

  function deleteText(id) {
    const idx = state.texts.findIndex(t => t.id === id);
    if (idx !== -1) {
      state.texts.splice(idx, 1);
      if (state.activeTextId === id) {
        state.activeTextId = state.texts.length > 0 ? state.texts[Math.max(0, idx - 1)].id : null;
      }
      renderTextList();
      updateTextOverlays();
      showToast('Texto eliminado');
    }
  }

  function getActiveImage() {
    return state.images.find(img => img.id === state.activeImageId) || state.images[0] || null;
  }

  function renderImageList() {
    if (!elements.imageLayersList) return;
    elements.imageLayersList.innerHTML = '';

    if (state.images.length === 0) {
      elements.imageLayersList.innerHTML = `<div class="layers-empty-hint">Aún no hay imágenes. Sube logos, escudos o estampados arriba.</div>`;
      if (elements.activeImageEditor) elements.activeImageEditor.style.display = 'none';
      return;
    }

    if (elements.activeImageEditor) elements.activeImageEditor.style.display = 'block';

    const activeItem = getActiveImage();
    if (!activeItem && state.images.length > 0) {
      state.activeImageId = state.images[0].id;
    }

    state.images.forEach((img, index) => {
      const card = document.createElement('div');
      card.className = `layer-item-card ${img.id === state.activeImageId ? 'active' : ''}`;
      card.setAttribute('data-id', img.id);

      const isEspalda = img.view === 'espalda';

      card.innerHTML = `
        <div class="layer-card-left">
          <img src="${img.src}" class="layer-card-thumb" alt="Miniatura">
          <span class="layer-card-title">Imagen ${index + 1} (${img.size}px)</span>
          <span class="layer-card-badge ${isEspalda ? 'espalda' : ''}">${isEspalda ? 'Espalda' : 'Frente'}</span>
        </div>
        <button type="button" class="layer-btn-delete" title="Eliminar imagen">✕</button>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.layer-btn-delete')) return;
        state.activeImageId = img.id;
        revealLayer(img.view);
        renderImageList();
        renderActiveImageEditor();
        updateImagesOverlays();
      });

      const delBtn = card.querySelector('.layer-btn-delete');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          deleteImage(img.id);
        });
      }

      elements.imageLayersList.appendChild(card);
    });

    renderActiveImageEditor();
  }

  function renderActiveImageEditor() {
    const item = getActiveImage();
    if (!item || !elements.activeImageEditor) return;

    if (elements.activeImageEditorTitle) {
      elements.activeImageEditorTitle.textContent = `Ajustar Imagen (${item.view.toUpperCase()})`;
    }

    if (elements.btnImgTargetFrente && elements.btnImgTargetEspalda) {
      elements.btnImgTargetFrente.classList.toggle('active', item.view === 'frente');
      elements.btnImgTargetEspalda.classList.toggle('active', item.view === 'espalda');
    }

    if (elements.btnImgPosPechoIzq) {
      elements.btnImgPosPechoIzq.style.display = item.view === 'espalda' ? 'none' : '';
    }
    if (elements.btnImgPosPechoDer) {
      elements.btnImgPosPechoDer.style.display = item.view === 'espalda' ? 'none' : '';
    }

    const imgPos = item.posPreset || (
      (item.view === 'frente' && item.x === 240 && item.y === 140) ? 'pecho_izq' :
      (item.view === 'frente' && item.x === 160 && item.y === 140) ? 'pecho_der' :
      (item.y === 130 || item.y === 145) ? 'arriba' :
      (item.y === 265) ? 'abajo' : 'centro'
    );
    if (elements.btnImgPosArriba) elements.btnImgPosArriba.classList.toggle('active', imgPos === 'arriba');
    if (elements.btnImgPosCentro) elements.btnImgPosCentro.classList.toggle('active', imgPos === 'centro');
    if (elements.btnImgPosAbajo) elements.btnImgPosAbajo.classList.toggle('active', imgPos === 'abajo');
    if (elements.btnImgPosPechoIzq) elements.btnImgPosPechoIzq.classList.toggle('active', imgPos === 'pecho_izq');
    if (elements.btnImgPosPechoDer) elements.btnImgPosPechoDer.classList.toggle('active', imgPos === 'pecho_der');

    if (elements.sliderImageSize) {
      elements.sliderImageSize.value = item.size;
    }
    if (elements.labelValImageSize) {
      elements.labelValImageSize.textContent = `${item.size}px`;
    }

    const imgRot = item.rotation || 0;
    if (elements.sliderImageRotate) {
      elements.sliderImageRotate.value = imgRot;
    }
    if (elements.labelValImageRotate) {
      elements.labelValImageRotate.textContent = `${imgRot}°`;
    }
  }

  function addNewImage(dataUrl, view) {
    const newId = 'img_' + Date.now();
    const defaultSize = view === 'frente' ? 45 : 95;
    const defaultPos = view === 'frente'
      ? { x: 240, y: initialLayerY(view, defaultSize, [140, 210, 270]) }
      : { x: 200, y: initialLayerY(view, defaultSize, [220, 270, 300]) };

    const newImg = {
      id: newId,
      src: dataUrl,
      view: view,
      x: defaultPos.x,
      y: defaultPos.y,
      size: defaultSize
    };

    state.images.push(newImg);
    state.activeImageId = newId;
    revealLayer(view);
    renderImageList();
    updateImagesOverlays();
    showToast(`Imagen agregada en: ${view.toUpperCase()}`);
  }

  function deleteImage(id) {
    const idx = state.images.findIndex(img => img.id === id);
    if (idx !== -1) {
      state.images.splice(idx, 1);
      if (state.activeImageId === id) {
        state.activeImageId = state.images.length > 0 ? state.images[Math.max(0, idx - 1)].id : null;
      }
      renderImageList();
      updateImagesOverlays();
      showToast('Imagen eliminada');
    }
  }

  function updateTextOverlays() {
    const frontTextLayer = document.getElementById('layer-texts-frente') || document.getElementById('layer-overlays-frente');
    const backTextLayer = document.getElementById('layer-texts-espalda') || document.getElementById('layer-overlays-espalda');

    if (frontTextLayer) frontTextLayer.innerHTML = '';
    if (backTextLayer) backTextLayer.innerHTML = '';

    state.texts.forEach(item => {
      if (!item.text && !item.isNick) return;
      const targetLayer = item.view === 'frente' ? frontTextLayer : backTextLayer;
      if (!targetLayer) return;

      const isSelected = item.id === state.activeTextId;
      const rot = item.rotation || 0;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', `draggable-text-group ${isSelected ? 'layer-selected' : ''}`);
      g.setAttribute('id', `group-text-${item.id}`);
      g.setAttribute('transform', `translate(${item.x}, ${item.y}) rotate(${rot})`);
      g.setAttribute('title', 'Haz clic para seleccionar o arrastra para mover');

      const color = item.color || '#ffffff';
      const font = item.font || "'Plus Jakarta Sans', sans-serif";
      const size = item.size || 22;

      if (item.isNick) {
        const text = item.text || '#APODO';
        const approxW = Math.max(60, text.length * (size * 0.65) + 20);

        const handleBox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        handleBox.setAttribute('class', 'drag-handle-box');
        handleBox.setAttribute('x', `-${approxW / 2}`);
        handleBox.setAttribute('y', `-${size + 4}`);
        handleBox.setAttribute('width', `${approxW}`);
        handleBox.setAttribute('height', `${size + 12}`);
        handleBox.setAttribute('rx', '6');
        g.appendChild(handleBox);

        const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        textEl.setAttribute('x', '0');
        textEl.setAttribute('y', '0');
        textEl.setAttribute('text-anchor', 'middle');
        textEl.setAttribute('fill', color);
        textEl.setAttribute('font-family', font);
        textEl.setAttribute('font-size', size);
        textEl.setAttribute('font-weight', '800');
        textEl.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))';
        textEl.textContent = text;
        g.appendChild(textEl);
      } else {
        const text = item.text || '';
        const approxW = Math.max(60, text.length * (size * 0.65) + 20);
        const handleBox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        handleBox.setAttribute('class', 'drag-handle-box');
        handleBox.setAttribute('x', `-${approxW / 2}`);
        handleBox.setAttribute('y', `-${size + 6}`);
        handleBox.setAttribute('width', `${approxW}`);
        handleBox.setAttribute('height', `${size + 14}`);
        handleBox.setAttribute('rx', '6');
        g.appendChild(handleBox);

        const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        textEl.setAttribute('x', '0');
        textEl.setAttribute('y', '0');
        textEl.setAttribute('text-anchor', 'middle');
        textEl.setAttribute('fill', color);
        textEl.setAttribute('font-family', font);
        textEl.setAttribute('font-size', size);
        textEl.setAttribute('font-weight', '900');
        textEl.setAttribute('letter-spacing', '2');
        textEl.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))';
        textEl.textContent = text;
        g.appendChild(textEl);
      }

      targetLayer.appendChild(g);

      g.addEventListener('click', () => {
        state.activeTextId = item.id;
        renderTextList();
        renderActiveTextEditor();
        updateTextOverlays();
      });

      makeSvgDraggable(g, (dx, dy) => {
        item.x = Math.max(40, Math.min(360, item.x + dx));
        item.y = Math.max(60, Math.min(330, item.y + dy));
        g.setAttribute('transform', `translate(${item.x}, ${item.y}) rotate(${item.rotation || 0})`);
      });
    });
  }

  function updateImagesOverlays() {
    const frontImagesLayer = document.getElementById('layer-images-frente') || document.getElementById('layer-overlays-frente');
    const backImagesLayer = document.getElementById('layer-images-espalda') || document.getElementById('layer-overlays-espalda');

    if (frontImagesLayer) frontImagesLayer.innerHTML = '';
    if (backImagesLayer) backImagesLayer.innerHTML = '';

    state.images.forEach(imgItem => {
      const targetLayer = imgItem.view === 'frente' ? frontImagesLayer : backImagesLayer;
      if (!targetLayer) return;

      const isSelected = imgItem.id === state.activeImageId;
      const rot = imgItem.rotation || 0;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', `draggable-logo-group ${isSelected ? 'layer-selected' : ''}`);
      g.setAttribute('id', `group-img-${imgItem.id}`);
      g.setAttribute('transform', `translate(${imgItem.x}, ${imgItem.y}) rotate(${rot})`);
      g.setAttribute('title', 'Haz clic para seleccionar o arrastra para mover');

      const img = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      img.setAttribute('href', imgItem.src);
      img.setAttribute('x', `-${imgItem.size / 2}`);
      img.setAttribute('y', `-${imgItem.size / 2}`);
      img.setAttribute('width', `${imgItem.size}`);
      img.setAttribute('height', `${imgItem.size}`);
      img.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      img.style.filter = 'drop-shadow(0 2px 5px rgba(0,0,0,0.6))';

      const handle = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      handle.setAttribute('class', 'drag-handle-box');
      handle.setAttribute('x', `-${imgItem.size / 2 + 4}`);
      handle.setAttribute('y', `-${imgItem.size / 2 + 4}`);
      handle.setAttribute('width', `${imgItem.size + 8}`);
      handle.setAttribute('height', `${imgItem.size + 8}`);
      handle.setAttribute('rx', '4');

      g.appendChild(handle);
      g.appendChild(img);
      targetLayer.appendChild(g);

      g.addEventListener('click', () => {
        state.activeImageId = imgItem.id;
        renderImageList();
        renderActiveImageEditor();
        updateImagesOverlays();
      });

      makeSvgDraggable(g, (dx, dy) => {
        imgItem.x = Math.max(40, Math.min(360, imgItem.x + dx));
        imgItem.y = Math.max(60, Math.min(330, imgItem.y + dy));
        g.setAttribute('transform', `translate(${imgItem.x}, ${imgItem.y}) rotate(${imgItem.rotation || 0})`);
      });
    });
  }

  function escapeXml(str) {
    return str.replace(/[<>&'"]/g, c => {
      switch (c) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '&': return '&amp;';
        case '\'': return '&apos;';
        case '"': return '&quot;';
      }
    });
  }

  // -------------------------------------------------------------------------
  // 13. MODAL DE SELECCIÓN DE MODELOS (EN 2 PASOS: FAMILIA -> CORTE)
  // -------------------------------------------------------------------------
  const FAMILY_DESCRIPTIONS = {
    americano: 'Chaqueta clásica generacional con broches metálicos frontales y rib deportivo.',
    canguro: 'El favorito clásico con capucha forrada, cordón ajustable y bolsillo delantero.',
    neck: 'Diseño con cuello alto, cierre metálico 1/4 en el pecho y bolsillos laterales.',
    polo: 'Polerón cerrado de cuello redondo rib clásico, limpio y cómodo sin capucha.',
    zipper: 'Polerón con cierre frontal completo, capucha con cordón y bolsillos divididos.'
  };

  function setupModalPicker() {
    // Abrir modal siempre iniciando en Paso 1 (Familias)
    elements.btnChangeModel.addEventListener('click', () => {
      setDialog(elements.modelPickerModal, true);
      renderModalFamiliesStep();
    });

    // Botón volver al Paso 1 (Familias)
    if (elements.btnBackToFamilies) {
      elements.btnBackToFamilies.addEventListener('click', () => {
        renderModalFamiliesStep();
      });
    }

    // Cerrar modal (solo disponible cuando ya eligió su primer modelo)
    elements.btnCloseModal.addEventListener('click', () => {
      if (!state.hasPickedInitialModel) return;
      setDialog(elements.modelPickerModal, false);
    });

    elements.modelPickerModal.addEventListener('click', (e) => {
      if (e.target === elements.modelPickerModal && state.hasPickedInitialModel) {
        setDialog(elements.modelPickerModal, false);
      }
    });
  }

  function renderModalFamiliesStep() {
    if (elements.modalTitle) {
      document.getElementById('stepLabel').textContent = 'Paso 1 de 2';
      elements.modalTitle.innerHTML = 'Elige tu <em>polerón</em>';
    }
    if (elements.modalSubtitle) {
      elements.modalSubtitle.textContent = 'Explora los cinco modelos y elige uno para ver sus cortes.';
    }
    if (elements.btnBackToFamilies) {
      elements.btnBackToFamilies.style.display = 'none';
    }
    if (elements.modalCategoriesNav) {
      elements.modalCategoriesNav.style.display = 'none';
    }
    if (elements.btnCloseModal) {
      elements.btnCloseModal.style.display = state.hasPickedInitialModel ? '' : 'none';
    }

    elements.submodelsGrid.innerHTML = '';
    elements.modelPickerModal.scrollTop = 0;
    elements.modalTitle.focus({ preventScroll: true });
    elements.submodelsGrid.classList.add('families-mode');

    Object.keys(CATALOG).forEach(catKey => {
      const cat = CATALOG[catKey];
      const firstSub = cat.submodels[0];
      const count = cat.submodels.length;
      const countLabel = count === 1 ? '1 corte' : `${count} cortes`;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'family-card';

      const miniSvg = buildSvgMarkup({
        view: 'frente',
        category: catKey,
        submodelId: firstSub.id
      });

      card.innerHTML = `
        <span class="family-card-badge">${countLabel}</span>
        <div class="family-thumb-box">
          ${miniSvg}
        </div>
        <div class="family-card-info">
          <div class="family-card-title">
            <span>${cat.name}</span>
          </div>
          <p class="family-card-desc">${FAMILY_DESCRIPTIONS[catKey] || ''}</p>
          <span class="family-card-cta">Ver cortes →</span>
        </div>
      `;

      // Colorear miniatura con contraste limpio para distinguir bien cada tipo
      card.querySelectorAll('.hoodie-part').forEach(p => {
        const part = p.getAttribute('data-part') || '';
        const isStrokeOnly = p.tagName.toLowerCase() === 'line' || p.getAttribute('fill') === 'none';
        if (isStrokeOnly) {
          p.style.fill = 'none';
          p.style.stroke = '#f8fafc';
          return;
        }
        if (part.includes('manga')) {
          p.style.fill = '#f8fafc';
        } else if (part.includes('gorro_int')) {
          p.style.fill = '#334155';
        } else if (part.includes('broches') || part === 'franja_botones') {
          p.style.fill = '#f8fafc';
        } else {
          p.style.fill = '#1e293b';
        }
        p.style.stroke = '#0f172a';
      });

      card.addEventListener('click', () => {
        renderModalCategoriesNav(catKey);
        renderModalSubmodels(catKey);
      });

      elements.submodelsGrid.appendChild(card);
    });
  }

  function renderModalCategoriesNav(activeKey) {
    const currentCat = activeKey || state.categoryKey;
    elements.modalCategoriesNav.innerHTML = '';
    elements.modalCategoriesNav.style.display = '';

    Object.keys(CATALOG).forEach(key => {
      const cat = CATALOG[key];
      const btn = document.createElement('button');
      btn.className = `cat-tab-btn cat-${key} ${key === currentCat ? 'active' : ''}`;
      btn.innerHTML = `<span>${cat.name}</span>`;

      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderModalSubmodels(key);
      });

      elements.modalCategoriesNav.appendChild(btn);
    });
  }

  function renderModalSubmodels(catKey) {
    const cat = CATALOG[catKey];
    if (elements.modalTitle) {
      document.getElementById('stepLabel').textContent = 'Paso 2 de 2';
      elements.modalTitle.textContent = `Elige el corte · ${cat.name}`;
    }
    if (elements.modalSubtitle) {
      elements.modalSubtitle.textContent = 'Después podrás personalizar cada pieza, añadir textos y subir imágenes.';
    }
    if (elements.btnBackToFamilies) {
      elements.btnBackToFamilies.style.display = 'flex';
    }
    if (elements.btnCloseModal) {
      elements.btnCloseModal.style.display = state.hasPickedInitialModel ? '' : 'none';
    }

    elements.submodelsGrid.innerHTML = '';
    elements.modelPickerModal.scrollTop = 0;
    elements.modalTitle.focus({ preventScroll: true });
    elements.submodelsGrid.classList.remove('families-mode');

    cat.submodels.forEach(sub => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `submodel-card ${state.hasPickedInitialModel && sub.id === state.submodelId ? 'current-selected' : ''}`;

      // Generar miniatura limpia en blanco
      const miniSvg = buildSvgMarkup({
        view: 'frente',
        category: catKey,
        submodelId: sub.id
      });

      card.innerHTML = `
        <div class="submodel-thumb-box">
          ${miniSvg}
        </div>
        <div class="submodel-footer-label">${sub.name}</div>
      `;

      // Colorear miniatura en monocromo con sutil contraste de cortes para distinguir cada diseño
      card.querySelectorAll('.hoodie-part').forEach(p => {
        const part = p.getAttribute('data-part') || '';
        const isStrokeOnly = p.tagName.toLowerCase() === 'line' || p.getAttribute('fill') === 'none';
        if (isStrokeOnly) {
          p.style.fill = 'none';
          p.style.stroke = part === 'lineas_rib' ? '#ffffff' : '#475569';
          return;
        }
        if (part === 'gorro_int') {
          p.style.fill = '#cbd5e1';
        } else if (part === 'cuello_pretinas' && sub.id.includes('linea')) {
          p.style.fill = '#475569';
        } else if (
          part.includes('franja') ||
          part === 'pecho_sup' ||
          part === 'pecho_diagonal' ||
          part === 'pecho_zigzag' ||
          part === 'pecho_v' ||
          part === 'pecho_triangulo' ||
          part === 'mitad_der' ||
          part === 'manga_der' ||
          part === 'mangas_ranglan'
        ) {
          p.style.fill = '#e2e8f0';
        } else {
          p.style.fill = '#ffffff';
        }
        p.style.stroke = '#334155';
      });

      card.addEventListener('click', () => {
        state.hasPickedInitialModel = true;
        setSubmodel(catKey, sub.id);
        setDialog(elements.modelPickerModal, false);
        showToast(`Modelo seleccionado: ${sub.name}`);
      });

      elements.submodelsGrid.appendChild(card);
    });
  }

  // -------------------------------------------------------------------------
  // 14. GENERADOR DE LIENZO PNG (COMPARTIDO PARA DESCARGA Y WHATSAPP)
  // -------------------------------------------------------------------------
  function generateMockupCanvas() {
    return new Promise((resolve, reject) => {
      const frontSvg = document.querySelector('#frontSvgContainer svg');
      const backSvg = document.querySelector('#backSvgContainer svg');

      if (!frontSvg || !backSvg) {
        reject(new Error('No se pudieron obtener las vistas del polerón'));
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');

      // Fondo claro para distinguir las telas oscuras también en el PNG.
      ctx.fillStyle = '#f3f2ee';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#17181b';
      ctx.fillRect(0, 0, canvas.width, 108);
      ['#00b0d0', '#e33391', '#ffdc14', '#17181b'].forEach((color, index) => {
        ctx.fillStyle = color;
        ctx.fillRect(300 * index, 108, 300, 7);
      });
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 30px Manrope, sans-serif';
      ctx.fillText('Serendipia Creaciones', 48, 49);
      ctx.font = '600 19px Manrope, sans-serif';
      ctx.fillText('Chillán  ·  WhatsApp +56 9 4299 2424', 48, 82);
      const sub = CATALOG[state.categoryKey].submodels.find(s => s.id === state.submodelId);
      ctx.textAlign = 'right';
      ctx.font = '700 27px Manrope, sans-serif';
      ctx.fillText(sub.name, 1152, 65, 630);
      ctx.textAlign = 'center';

      // Clonar SVGs para limpiar elementos de interacción (como cajas de arrastre)
      const frontClone = frontSvg.cloneNode(true);
      const backClone = backSvg.cloneNode(true);

      frontClone.querySelectorAll('.drag-handle-box').forEach(el => el.remove());
      backClone.querySelectorAll('.drag-handle-box').forEach(el => el.remove());
      frontClone.querySelectorAll('.active-selected-part').forEach(el => el.classList.remove('active-selected-part'));
      backClone.querySelectorAll('.active-selected-part').forEach(el => el.classList.remove('active-selected-part'));

      const frontXml = new XMLSerializer().serializeToString(frontClone);
      const backXml = new XMLSerializer().serializeToString(backClone);

      const imgFront = new Image();
      const imgBack = new Image();

      imgFront.onload = () => {
        // Dibujar vista frontal a la izquierda
        ctx.drawImage(imgFront, 60, 120, 500, 500);

        ctx.fillStyle = '#17181b';
        ctx.font = '800 21px Manrope, sans-serif';
        ctx.fillText('FRENTE', 310, 646);

        imgBack.onload = () => {
          // Dibujar vista trasera a la derecha
          ctx.drawImage(imgBack, 640, 120, 500, 500);
          ctx.fillText('ESPALDA', 890, 646);
          resolve(canvas);
        };
        imgBack.onerror = reject;
        imgBack.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(backXml);
      };
      imgFront.onerror = reject;
      imgFront.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(frontXml);
    });
  }

  // -------------------------------------------------------------------------
  // 15. EXPORTAR A WHATSAPP CON DETALLES TÉCNICOS + IMAGEN DEL DISEÑO
  // -------------------------------------------------------------------------
  function quoteMessage(includeNames) {
    const cat = CATALOG[state.categoryKey];
    const sub = cat.submodels.find(s => s.id === state.submodelId);

    let colorsList = '';
    sub.cuts.forEach(partKey => {
      const hex = state.colors[partKey] || '#162238';
      const colorObj = FABRIC_COLORS.find(c => c.hex.toLowerCase() === hex.toLowerCase());
      const colorName = colorObj ? colorObj.name : hex;
      const partLabel = PART_LABELS[partKey] || partKey;
      colorsList += `• ${partLabel}: *${colorName}*\n`;
    });

    let extraDetails = '';
    if (state.texts.length > 0) {
      extraDetails += `\n📝 *Textos y Bordados:*\n`;
      state.texts.forEach((t) => {
        const viewStr = t.view === 'frente' ? 'Pecho/Frente' : 'Espalda';
        const typeStr = t.isNick ? 'Apodo (#)' : 'Texto';
        const rotStr = t.rotation ? ` (Giro: ${t.rotation}°)` : '';
        extraDetails += `• [${viewStr}] ${typeStr}: *${t.text}*${rotStr}\n`;
      });
    }

    if (state.images.length > 0) {
      extraDetails += `\n🖼️ *Imágenes y Estampados:*\n`;
      state.images.forEach((img, i) => {
        const viewStr = img.view === 'frente' ? 'Pecho/Frente' : 'Espalda';
        const rotStr = img.rotation ? `, Giro: ${img.rotation}°` : '';
        extraDetails += `• [${viewStr}] Imagen ${i + 1} (${img.size}px${rotStr})\n`;
      });
    }

    let rosterDetails = '';
    if (state.students.length > 0) {
      const countsBySize = {};
      state.students.forEach(s => {
        const sz = s.size || 'M';
        countsBySize[sz] = (countsBySize[sz] || 0) + 1;
      });
      const sizesSummary = Object.keys(countsBySize).map(sz => `${sz}: ${countsBySize[sz]}`).join(' | ');
      rosterDetails += `\n📋 *Lista de Alumnos (${state.students.length} polerones):*\n`;
      rosterDetails += `• *Desglose de tallas:* ${sizesSummary}\n`;
      if (includeNames) state.students.forEach((s, idx) => {
        const nickPart = s.nick ? ` (Apodo: *${s.nick}*)` : '';
        rosterDetails += `  ${idx + 1}. ${s.name} - Talla *${s.size}*${nickPart}\n`;
      });
    }

    return `¡Hola Serendipia Creaciones! 👋
Acabo de crear este diseño en su *Personalizador de Polerones* y quisiera cotizarlo para mi curso:

🧥 *Modelo:* ${sub.name}

🎨 *Combinación de Colores:*
${colorsList}${extraDetails}${rosterDetails}

¿Podrían indicarme los valores por cantidad, tallas disponibles y tiempos de confección? ¡Muchas gracias!`;

  }

  // Un único PNG para compartir, copiar y descargar. No contiene la lista del curso.
  async function designFile() {
    const filename = 'mockup-' + state.submodelId + '-serendipia.png';
    const canvas = await generateMockupCanvas();
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG vacío')), 'image/png');
    });
    return new File([blob], filename, { type: 'image/png' });
  }

  const shareDialog = document.getElementById('designShare');
  const shareStatus = document.getElementById('shareStatus');
  const sharePreview = document.getElementById('sharePreview');
  const saveDesign = document.getElementById('saveDesign');
  const copyDesign = document.getElementById('copyDesign');
  const nativeShare = document.getElementById('nativeShare');
  const includeRoster = document.getElementById('includeRoster');
  const openChat = document.getElementById('openChat');
  let currentFile;
  let previewUrl;
  let shareSession = 0;

  function refreshQuote() {
    const message = quoteMessage(includeRoster.checked);
    document.getElementById('quotePreview').textContent = message;
    openChat.href = 'https://wa.me/56942992424?text=' + encodeURIComponent(message);
  }

  function supportsSharing(file) {
    return Boolean(navigator.share && navigator.canShare?.({ files: [file] }));
  }

  // Invocar write durante el clic: algunos navegadores exigen activación del usuario.
  async function copyImage(filePromise) {
    try {
      if (!navigator.clipboard?.write || !window.ClipboardItem) return false;
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': filePromise })]);
      return true;
    } catch {
      return false;
    }
  }

  function copyInstructions(copied, quote) {
    if (copied) return quote
      ? 'Imagen copiada. Envía el mensaje y luego pega la imagen en el chat.'
      : 'Imagen copiada. Pégala en la conversación que prefieras.';
    return quote
      ? 'El chat se abrirá con el mensaje. Para incluir la imagen, descarga el PNG y adjúntalo en WhatsApp.'
      : 'Descarga el PNG o copia la imagen para compartirla en tu aplicación de mensajería.';
  }

  async function openShareDialog(quote, preparedFile = null) {
    const session = ++shareSession;
    document.getElementById('shareHeading').textContent = quote ? 'Cotizar por WhatsApp' : 'Compartir diseño';
    document.getElementById('quoteOptions').hidden = !quote;
    document.getElementById('shareRoster').hidden = !state.students.length;
    shareDialog.querySelector('details').open = false;
    includeRoster.checked = false;
    if (quote) refreshQuote();
    shareStatus.textContent = 'Preparando la imagen del diseño…';
    sharePreview.hidden = saveDesign.hidden = copyDesign.hidden = nativeShare.hidden = true;
    shareDialog.showModal();
    const ready = preparedFile ? Promise.resolve(preparedFile) : designFile();
    const copying = quote ? copyImage(ready) : Promise.resolve(false);
    try {
      const file = await ready;
      if (session !== shareSession || !shareDialog.open) return;
      currentFile = file;
      previewUrl = URL.createObjectURL(file);
      sharePreview.src = saveDesign.href = previewUrl;
      saveDesign.download = file.name;
      sharePreview.hidden = saveDesign.hidden = false;
      nativeShare.hidden = !supportsSharing(file);
      copyDesign.hidden = !navigator.clipboard?.write || !window.ClipboardItem;
      shareStatus.textContent = quote ? 'Imagen lista. Intentando copiarla al portapapeles…' : copyInstructions(false, false);
      const copied = await copying;
      if (session === shareSession) {
        shareStatus.textContent = copyInstructions(copied, quote);
        if (quote && !nativeShare.hidden) {
          shareStatus.textContent += ' Para enviarla sin pegar, pulsa «Compartir imagen» y elige el contacto en WhatsApp.';
        }
      }
    } catch {
      if (session === shareSession) shareStatus.textContent = quote
        ? 'No se pudo crear el PNG. Aún puedes enviar la cotización por texto.'
        : 'No se pudo crear el PNG. Cierra esta ventana y vuelve a intentarlo.';
    }
  }

  async function shareDesign() {
    const button = document.getElementById('btnShareDesign');
    button.disabled = true;
    try {
      const file = await designFile();
      if (supportsSharing(file)) {
        try {
          await navigator.share({ files: [file] });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
          // Si caducó la activación durante el render, permitir compartir en otro clic.
        }
      }
      openShareDialog(false, file);
    } catch {
      showToast('No se pudo preparar la imagen. Inténtalo de nuevo.');
    } finally {
      button.disabled = false;
    }
  }

  nativeShare.addEventListener('click', async () => {
    try {
      await navigator.share({ files: [currentFile] });
    } catch (error) {
      if (error.name !== 'AbortError') shareStatus.textContent = 'No se pudo abrir el menú. Puedes descargar el PNG.';
    }
  });
  copyDesign.addEventListener('click', async () => {
    const session = shareSession;
    const copied = await copyImage(Promise.resolve(currentFile));
    if (session === shareSession) shareStatus.textContent = copyInstructions(copied, !document.getElementById('quoteOptions').hidden);
  });
  includeRoster.addEventListener('change', refreshQuote);
  shareDialog.addEventListener('close', () => {
    shareSession++;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = currentFile = null;
    sharePreview.removeAttribute('src');
    saveDesign.removeAttribute('href');
    openChat.removeAttribute('href');
    document.getElementById('quotePreview').textContent = '';
  });

  async function downloadMockupPng() {
    try {
      const file = await designFile();
      const link = document.createElement('a');
      link.download = file.name;
      link.href = URL.createObjectURL(file);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      showToast('No se pudo descargar el diseño. Inténtalo de nuevo.');
    }
  }


  // 16. EVENT LISTENERS GENERALES
  // -------------------------------------------------------------------------
  
  // -------------------------------------------------------------------------
  // GESTOR DE LISTA DE CURSO: ALUMNOS, APODOS Y TALLAS
  // -------------------------------------------------------------------------
  function initRosterFromStorage() {
    state.students = [];
    try {
      const saved = localStorage.getItem('serendipia_curso_roster');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          state.students = parsed;
        }
      }
    } catch (_) {}
    renderRoster();
  }

  function saveRosterToStorage() {
    try {
      localStorage.setItem('serendipia_curso_roster', JSON.stringify(state.students));
    } catch (_) {}
    renderRoster();
  }

  function renderRoster() {
    if (!Array.isArray(state.students)) state.students = [];
    if (!elements.rosterTableBody) return;
    elements.rosterTableBody.innerHTML = '';

    const count = state.students.length;
    if (elements.rosterCountBadge) elements.rosterCountBadge.textContent = count;
    if (elements.rosterTotalStudents) elements.rosterTotalStudents.textContent = count;

    const nicksCount = state.students.filter(s => s.nick && s.nick.trim().length > 0).length;
    if (elements.rosterTotalNicks) elements.rosterTotalNicks.textContent = nicksCount;

    // Desglose de tallas
    if (elements.rosterSizesBreakdown) {
      if (count === 0) {
        elements.rosterSizesBreakdown.innerHTML = '<span class="size-pill-tag">Sin alumnos aún</span>';
      } else {
        const countsBySize = {};
        state.students.forEach(s => {
          const sz = s.size || 'M';
          countsBySize[sz] = (countsBySize[sz] || 0) + 1;
        });
        const order = ['12', '14', '16', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
        const sortedSizes = Object.keys(countsBySize).sort((a, b) => {
          const ia = order.indexOf(a);
          const ib = order.indexOf(b);
          return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        });
        elements.rosterSizesBreakdown.innerHTML = sortedSizes
          .map(sz => `<span class="size-pill-tag">${sz}: <strong>${countsBySize[sz]}</strong></span>`)
          .join('');
      }
    }

    if (count === 0) {
      if (elements.rosterEmptyState) elements.rosterEmptyState.style.display = 'flex';
      if (elements.rosterTable) elements.rosterTable.style.display = 'none';
      return;
    }

    if (elements.rosterEmptyState) elements.rosterEmptyState.style.display = 'none';
    if (elements.rosterTable) elements.rosterTable.style.display = 'table';

    state.students.forEach((stu, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="color: var(--text-muted); font-size: 0.78rem;">${index + 1}</td>
        <td><span class="roster-student-name">${stu.name}</span></td>
        <td>${stu.nick ? `<span class="roster-student-nick">${stu.nick}</span>` : '<span style="color: var(--text-muted); font-size: 0.76rem;">(Sin apodo)</span>'}</td>
        <td style="text-align: center;"><span class="roster-student-size-badge">${stu.size}</span></td>
        <td style="text-align: center;">
          <button type="button" class="btn-remove-student" title="Eliminar alumno" data-index="${index}">✕</button>
        </td>
      `;

      const delBtn = tr.querySelector('.btn-remove-student');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          state.students.splice(index, 1);
          saveRosterToStorage();
          showToast('Alumno eliminado de la lista');
        });
      }

      elements.rosterTableBody.appendChild(tr);
    });
  }

  function addStudent(name, nick, size) {
    if (!name || !name.trim()) return;
    state.students.push({
      name: name.trim(),
      nick: (nick || '').trim(),
      size: (size || 'S').trim().toUpperCase()
    });
    saveRosterToStorage();
    showToast(`${name.trim()} agregado a la lista`);
  }

  function processBulkRoster(rawText) {
    if (!rawText || !rawText.trim()) return;
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    let added = 0;

    lines.forEach(line => {
      // Separar por coma, tab o punto y coma
      const parts = line.split(/[\t,;]+/).map(p => p.trim()).filter(Boolean);
      if (parts.length >= 1) {
        const name = parts[0];
        let nick = '';
        let size = 'M';

        if (parts.length === 2) {
          // Detectar si la segunda parte es talla o apodo
          const candidateSize = parts[1].toUpperCase();
          if (['12', '14', '16', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'].includes(candidateSize)) {
            size = candidateSize;
          } else {
            nick = parts[1];
          }
        } else if (parts.length >= 3) {
          nick = parts[1];
          size = parts[2].toUpperCase();
        }

        state.students.push({ name, nick, size });
        added++;
      }
    });

    if (added > 0) {
      saveRosterToStorage();
      showToast(`¡${added} alumnos agregados en bloque!`);
    }
  }

  function exportRosterToCsv() {
    if (state.students.length === 0) {
      alert('Aún no has agregado alumnos a la lista');
      return;
    }
    const cat = CATALOG[state.categoryKey];
    const sub = cat.submodels.find(s => s.id === state.submodelId);
    let csv = `# LISTA DE CURSO - POLERONES GENERACIONALES\n`;
    csv += `# Modelo: ${sub.name}\n`;
    csv += `# Total Alumnos: ${state.students.length}\n\n`;
    csv += `Numero,Nombre del Alumno,Apodo Bordado,Talla\n`;

    state.students.forEach((s, idx) => {
      const cleanName = `"${s.name.replace(/"/g, '""')}"`;
      const cleanNick = `"${(s.nick || '').replace(/"/g, '""')}"`;
      csv += `${idx + 1},${cleanName},${cleanNick},${s.size}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `lista-alumnos-poleron-${state.submodelId}.csv`;
    link.click();
    showToast('Archivo CSV descargado para Excel');
  }

  function setupRosterListeners() {
    if (elements.btnOpenRosterModal) {
      elements.btnOpenRosterModal.addEventListener('click', () => {
        if (elements.rosterModal) setDialog(elements.rosterModal, true);
        renderRoster();
      });
    }

    if (elements.btnCloseRosterModal) {
      elements.btnCloseRosterModal.addEventListener('click', () => {
        if (elements.rosterModal) setDialog(elements.rosterModal, false);
      });
    }

    if (elements.btnDoneRoster) {
      elements.btnDoneRoster.addEventListener('click', () => {
        if (elements.rosterModal) setDialog(elements.rosterModal, false);
        showToast('Lista de alumnos guardada');
      });
    }

    if (elements.rosterModal) {
      elements.rosterModal.addEventListener('click', (e) => {
        if (e.target === elements.rosterModal) {
          setDialog(elements.rosterModal, false);
        }
      });
    }

    const handleAddStudent = () => {
      const name = elements.inputStudentName ? elements.inputStudentName.value.trim() : '';
      const nick = elements.inputStudentNick ? elements.inputStudentNick.value.trim() : '';
      const size = elements.selectStudentSize ? elements.selectStudentSize.value : 'M';
      if (!name) {
        showToast('⚠️ Por favor escribe el nombre del alumno');
        if (elements.inputStudentName) elements.inputStudentName.focus();
        return;
      }
      addStudent(name, nick, size);
      if (elements.inputStudentName) {
        elements.inputStudentName.value = '';
        elements.inputStudentName.focus();
      }
      if (elements.inputStudentNick) {
        elements.inputStudentNick.value = '';
      }
    };

    if (elements.btnAddStudent) {
      elements.btnAddStudent.addEventListener('click', handleAddStudent);
    }

    if (elements.formAddStudent) {
      elements.formAddStudent.addEventListener('submit', (e) => {
        e.preventDefault();
        handleAddStudent();
      });
    }

    if (elements.inputStudentName) {
      elements.inputStudentName.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleAddStudent();
        }
      });
    }

    if (elements.inputStudentNick) {
      elements.inputStudentNick.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleAddStudent();
        }
      });
    }

    if (elements.btnToggleBulk && elements.rosterBulkContainer) {
      elements.btnToggleBulk.addEventListener('click', () => {
        const isHidden = elements.rosterBulkContainer.style.display === 'none';
        elements.rosterBulkContainer.style.display = isHidden ? 'flex' : 'none';
        if (isHidden && elements.textareaBulkRoster) elements.textareaBulkRoster.focus();
      });
    }

    if (elements.btnCancelBulk && elements.rosterBulkContainer) {
      elements.btnCancelBulk.addEventListener('click', () => {
        elements.rosterBulkContainer.style.display = 'none';
      });
    }

    if (elements.btnProcessBulk && elements.textareaBulkRoster) {
      elements.btnProcessBulk.addEventListener('click', () => {
        processBulkRoster(elements.textareaBulkRoster.value);
        elements.textareaBulkRoster.value = '';
        if (elements.rosterBulkContainer) elements.rosterBulkContainer.style.display = 'none';
      });
    }

    if (elements.btnExportCsv) {
      elements.btnExportCsv.addEventListener('click', exportRosterToCsv);
    }

    if (elements.btnClearRoster) {
      elements.btnClearRoster.addEventListener('click', () => {
        if (state.students.length === 0) return;
        if (confirm('¿Estás seguro de que deseas vaciar toda la lista de alumnos?')) {
          state.students = [];
          saveRosterToStorage();
          showToast('Lista vaciada');
        }
      });
    }
  }

  function setupEventListeners() {
    setupModalPicker();
    setupRosterListeners();

    // Selector de parte desde dropdown
    elements.partSelectorDropdown.addEventListener('change', (e) => {
      state.activePart = e.target.value;
      const currentColorOfPart = state.colors[state.activePart] || state.selectedColorHex;
      updateColorIndicators(currentColorOfPart);
      updateSvgColors();
    });

    // Input de color nativo
    elements.inputNativeColor.addEventListener('input', (e) => {
      applyColor(e.target.value, 'Color Personalizado');
    });

    // -----------------------------------------------------------------------
    // GESTIÓN DE TEXTOS MULTICAPA (LISTENERS)
    // -----------------------------------------------------------------------
    if (elements.btnAddText) {
      elements.btnAddText.addEventListener('click', addNewText);
    }

    if (elements.inputTextContent) {
      elements.inputTextContent.addEventListener('input', (e) => {
        const item = getActiveText();
        if (item) {
          item.text = e.target.value;
          renderTextList();
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextTargetFrente) {
      elements.btnTextTargetFrente.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.view = 'frente';
          revealLayer(item.view);
          item.x = 200;
          item.y = 155;
          item.posPreset = 'centro';
          renderTextList();
          updateTextOverlays();
          showToast('Texto movido a: FRENTE');
        }
      });
    }

    if (elements.btnTextTargetEspalda) {
      elements.btnTextTargetEspalda.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.view = 'espalda';
          revealLayer(item.view);
          item.x = 200;
          item.y = 160;
          item.posPreset = 'centro';
          renderTextList();
          updateTextOverlays();
          showToast('Texto movido a: ESPALDA');
        }
      });
    }

    if (elements.btnTextStyleNormal) {
      elements.btnTextStyleNormal.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.isNick = false;
          renderTextList();
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextStyleNick) {
      elements.btnTextStyleNick.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.isNick = true;
          renderTextList();
          updateTextOverlays();
        }
      });
    }

    if (elements.sliderTextSize) {
      elements.sliderTextSize.addEventListener('input', (e) => {
        const item = getActiveText();
        if (item) {
          item.size = parseInt(e.target.value, 10);
          if (elements.labelValTextSize) elements.labelValTextSize.textContent = `${item.size}px`;
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextSizeDown) {
      elements.btnTextSizeDown.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.size = Math.max(10, item.size - 2);
          if (elements.sliderTextSize) elements.sliderTextSize.value = item.size;
          if (elements.labelValTextSize) elements.labelValTextSize.textContent = `${item.size}px`;
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextSizeUp) {
      elements.btnTextSizeUp.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.size = Math.min(48, item.size + 2);
          if (elements.sliderTextSize) elements.sliderTextSize.value = item.size;
          if (elements.labelValTextSize) elements.labelValTextSize.textContent = `${item.size}px`;
          updateTextOverlays();
        }
      });
    }

    if (elements.sliderTextRotate) {
      elements.sliderTextRotate.addEventListener('input', (e) => {
        const item = getActiveText();
        if (item) {
          item.rotation = parseInt(e.target.value, 10) || 0;
          if (elements.labelValTextRotate) elements.labelValTextRotate.textContent = `${item.rotation}°`;
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextRotateLeft) {
      elements.btnTextRotateLeft.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.rotation = Math.max(-180, (item.rotation || 0) - 15);
          if (elements.sliderTextRotate) elements.sliderTextRotate.value = item.rotation;
          if (elements.labelValTextRotate) elements.labelValTextRotate.textContent = `${item.rotation}°`;
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextRotateRight) {
      elements.btnTextRotateRight.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.rotation = Math.min(180, (item.rotation || 0) + 15);
          if (elements.sliderTextRotate) elements.sliderTextRotate.value = item.rotation;
          if (elements.labelValTextRotate) elements.labelValTextRotate.textContent = `${item.rotation}°`;
          updateTextOverlays();
        }
      });
    }

    if (elements.btnTextRotateReset) {
      elements.btnTextRotateReset.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.rotation = 0;
          if (elements.sliderTextRotate) elements.sliderTextRotate.value = 0;
          if (elements.labelValTextRotate) elements.labelValTextRotate.textContent = '0°';
          updateTextOverlays();
          showToast('Texto enderezado (0°)');
        }
      });
    }

    if (elements.fontOptionBtns) {
      elements.fontOptionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const item = getActiveText();
          if (item) {
            item.font = btn.getAttribute('data-font');
            renderActiveTextEditor();
            updateTextOverlays();
          }
        });
      });
    }

    if (elements.inputTextColor) {
      elements.inputTextColor.addEventListener('input', (e) => {
        const item = getActiveText();
        if (item) {
          item.color = e.target.value;
          updateTextOverlays();
        }
      });
    }

    if (elements.btnPosArriba) {
      elements.btnPosArriba.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.x = 200;
          item.y = 125;
          item.posPreset = 'arriba';
          renderActiveTextEditor();
          updateTextOverlays();
          showToast('Texto ubicado arriba');
        }
      });
    }

    if (elements.btnPosCentro) {
      elements.btnPosCentro.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.x = 200;
          item.y = item.view === 'frente' ? 155 : 170;
          item.posPreset = 'centro';
          renderActiveTextEditor();
          updateTextOverlays();
          showToast('Texto centrado');
        }
      });
    }

    if (elements.btnPosAbajo) {
      elements.btnPosAbajo.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          item.x = 200;
          item.y = 235;
          item.posPreset = 'abajo';
          renderActiveTextEditor();
          updateTextOverlays();
          showToast('Texto ubicado abajo');
        }
      });
    }

    if (elements.btnPosPechoIzq) {
      elements.btnPosPechoIzq.addEventListener('click', () => {
        const item = getActiveText();
        if (item && item.view === 'frente') {
          item.x = 240;
          item.y = 145;
          item.posPreset = 'pecho_izq';
          renderActiveTextEditor();
          updateTextOverlays();
          showToast('Texto ubicado en pecho izquierdo');
        }
      });
    }

    if (elements.btnPosPechoDer) {
      elements.btnPosPechoDer.addEventListener('click', () => {
        const item = getActiveText();
        if (item && item.view === 'frente') {
          item.x = 160;
          item.y = 145;
          item.posPreset = 'pecho_der';
          renderActiveTextEditor();
          updateTextOverlays();
          showToast('Texto ubicado en pecho derecho');
        }
      });
    }

    if (elements.btnDeleteCurrentText) {
      elements.btnDeleteCurrentText.addEventListener('click', () => {
        const item = getActiveText();
        if (item) {
          deleteText(item.id);
        }
      });
    }

    // -----------------------------------------------------------------------
    // GESTIÓN DE IMÁGENES MULTICAPA (LISTENERS)
    // -----------------------------------------------------------------------
    if (elements.btnUploadTargetFrente && elements.btnUploadTargetEspalda) {
      elements.btnUploadTargetFrente.addEventListener('click', () => {
        state.newImageUploadTarget = 'frente';
        elements.btnUploadTargetFrente.classList.add('active');
        elements.btnUploadTargetEspalda.classList.remove('active');
      });
      elements.btnUploadTargetEspalda.addEventListener('click', () => {
        state.newImageUploadTarget = 'espalda';
        elements.btnUploadTargetEspalda.classList.add('active');
        elements.btnUploadTargetFrente.classList.remove('active');
      });
    }

    if (elements.uploadDropzoneUniversal && elements.imageFileInputUniversal) {
      elements.uploadDropzoneUniversal.addEventListener('click', () => {
        elements.imageFileInputUniversal.click();
      });

      elements.imageFileInputUniversal.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            addNewImage(event.target.result, state.newImageUploadTarget || 'frente');
            elements.imageFileInputUniversal.value = '';
          };
          reader.readAsDataURL(file);
        }
      });
    }

    if (elements.btnImgTargetFrente && elements.btnImgTargetEspalda) {
      elements.btnImgTargetFrente.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.view = 'frente';
          revealLayer(item.view);
          item.x = 240;
          item.y = 140;
          item.posPreset = 'pecho_izq';
          renderImageList();
          updateImagesOverlays();
          showToast('Imagen movida a: FRENTE');
        }
      });
      elements.btnImgTargetEspalda.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.view = 'espalda';
          revealLayer(item.view);
          item.x = 200;
          item.y = 220;
          item.posPreset = 'centro';
          renderImageList();
          updateImagesOverlays();
          showToast('Imagen movida a: ESPALDA');
        }
      });
    }

    if (elements.sliderImageSize) {
      elements.sliderImageSize.addEventListener('input', (e) => {
        const item = getActiveImage();
        if (item) {
          item.size = parseInt(e.target.value, 10);
          if (elements.labelValImageSize) elements.labelValImageSize.textContent = `${item.size}px`;
          updateImagesOverlays();
        }
      });
    }

    if (elements.btnImageSizeDown) {
      elements.btnImageSizeDown.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.size = Math.max(20, item.size - 8);
          if (elements.sliderImageSize) elements.sliderImageSize.value = item.size;
          if (elements.labelValImageSize) elements.labelValImageSize.textContent = `${item.size}px`;
          updateImagesOverlays();
        }
      });
    }

    if (elements.btnImageSizeUp) {
      elements.btnImageSizeUp.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.size = Math.min(230, item.size + 8);
          if (elements.sliderImageSize) elements.sliderImageSize.value = item.size;
          if (elements.labelValImageSize) elements.labelValImageSize.textContent = `${item.size}px`;
          updateImagesOverlays();
        }
      });
    }

    if (elements.sliderImageRotate) {
      elements.sliderImageRotate.addEventListener('input', (e) => {
        const item = getActiveImage();
        if (item) {
          item.rotation = parseInt(e.target.value, 10) || 0;
          if (elements.labelValImageRotate) elements.labelValImageRotate.textContent = `${item.rotation}°`;
          updateImagesOverlays();
        }
      });
    }

    if (elements.btnImageRotateLeft) {
      elements.btnImageRotateLeft.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.rotation = Math.max(-180, (item.rotation || 0) - 15);
          if (elements.sliderImageRotate) elements.sliderImageRotate.value = item.rotation;
          if (elements.labelValImageRotate) elements.labelValImageRotate.textContent = `${item.rotation}°`;
          updateImagesOverlays();
        }
      });
    }

    if (elements.btnImageRotateRight) {
      elements.btnImageRotateRight.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.rotation = Math.min(180, (item.rotation || 0) + 15);
          if (elements.sliderImageRotate) elements.sliderImageRotate.value = item.rotation;
          if (elements.labelValImageRotate) elements.labelValImageRotate.textContent = `${item.rotation}°`;
          updateImagesOverlays();
        }
      });
    }

    if (elements.btnImageRotateReset) {
      elements.btnImageRotateReset.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.rotation = 0;
          if (elements.sliderImageRotate) elements.sliderImageRotate.value = 0;
          if (elements.labelValImageRotate) elements.labelValImageRotate.textContent = '0°';
          updateImagesOverlays();
          showToast('Imagen enderezada (0°)');
        }
      });
    }

    if (elements.btnImgPosArriba) {
      elements.btnImgPosArriba.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.x = 200;
          item.y = item.view === 'frente' ? 130 : 145;
          item.posPreset = 'arriba';
          renderActiveImageEditor();
          updateImagesOverlays();
          showToast('Imagen ubicada arriba');
        }
      });
    }

    if (elements.btnImgPosCentro) {
      elements.btnImgPosCentro.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.x = 200;
          item.y = item.view === 'frente' ? 160 : 220;
          item.posPreset = 'centro';
          renderActiveImageEditor();
          updateImagesOverlays();
          showToast('Imagen centrada');
        }
      });
    }

    if (elements.btnImgPosAbajo) {
      elements.btnImgPosAbajo.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          item.x = 200;
          item.y = 265;
          item.posPreset = 'abajo';
          renderActiveImageEditor();
          updateImagesOverlays();
          showToast('Imagen ubicada abajo');
        }
      });
    }

    if (elements.btnImgPosPechoIzq) {
      elements.btnImgPosPechoIzq.addEventListener('click', () => {
        const item = getActiveImage();
        if (item && item.view === 'frente') {
          item.x = 240;
          item.y = 140;
          item.posPreset = 'pecho_izq';
          renderActiveImageEditor();
          updateImagesOverlays();
          showToast('Imagen en pecho izquierdo');
        }
      });
    }

    if (elements.btnImgPosPechoDer) {
      elements.btnImgPosPechoDer.addEventListener('click', () => {
        const item = getActiveImage();
        if (item && item.view === 'frente') {
          item.x = 160;
          item.y = 140;
          item.posPreset = 'pecho_der';
          renderActiveImageEditor();
          updateImagesOverlays();
          showToast('Imagen en pecho derecho');
        }
      });
    }

    if (elements.btnDeleteCurrentImage) {
      elements.btnDeleteCurrentImage.addEventListener('click', () => {
        const item = getActiveImage();
        if (item) {
          deleteImage(item.id);
        }
      });
    }

    // Alternar vistas (Ambas Vistas, Solo Frente, Solo Espalda)
    const sweatshirtContainer = document.querySelector('.sweatshirt-dual-view');
    elements.viewPillBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        elements.viewPillBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const view = btn.getAttribute('data-view');
        state.activeView = view;
        if (view !== 'ambos') {
          state.newImageUploadTarget = view;
          elements.btnUploadTargetFrente.classList.toggle('active', view === 'frente');
          elements.btnUploadTargetEspalda.classList.toggle('active', view === 'espalda');
        }

        if (view === 'frente') {
          if (sweatshirtContainer) sweatshirtContainer.classList.add('single-view');
          elements.viewCardFront.classList.remove('view-hidden');
          elements.viewCardBack.classList.add('view-hidden');
          showToast('Vista: Solo Frente');
        } else if (view === 'espalda') {
          if (sweatshirtContainer) sweatshirtContainer.classList.add('single-view');
          elements.viewCardFront.classList.add('view-hidden');
          elements.viewCardBack.classList.remove('view-hidden');
          showToast('Vista: Solo Espalda');
        } else {
          // Ambos
          if (sweatshirtContainer) sweatshirtContainer.classList.remove('single-view');
          elements.viewCardFront.classList.remove('view-hidden');
          elements.viewCardBack.classList.remove('view-hidden');
          showToast('Vista: Ambas Vistas');
        }
      });
    });

    // Botones de acción principales
    elements.btnWhatsAppQuote.addEventListener('click', () => openShareDialog(true));
    document.getElementById('btnShareDesign').addEventListener('click', shareDesign);
    elements.btnDownloadPng.addEventListener('click', downloadMockupPng);

    elements.btnResetAll.addEventListener('click', () => {
      if (confirm('¿Deseas reiniciar los colores y diseño de este modelo?')) {
        state.colors = {};
        state.images = [];
        state.activeImageId = null;
        state.texts = [
          {
            id: 't_gen',
            text: 'GENERACIÓN 2026',
            view: 'espalda',
            x: 200,
            y: 160,
            size: 14,
            font: "'Plus Jakarta Sans', sans-serif",
            color: '#ffffff',
            isNick: false
          },
          {
            id: 't_nick',
            text: '#MATI',
            view: 'espalda',
            x: 200,
            y: 200,
            size: 11,
            font: "'Plus Jakarta Sans', sans-serif",
            color: '#ffffff',
            isNick: true
          }
        ];
        state.activeTextId = 't_gen';
        renderTextList();
        renderImageList();
        setSubmodel(state.categoryKey, state.submodelId);
        showToast('Diseño reiniciado');
      }
    });
  }

  // -------------------------------------------------------------------------
  // 17. GESTIÓN DE TABS LATERALES
  // -------------------------------------------------------------------------
  function setupTabNavigation() {
    elements.toolTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        elements.toolTabBtns.forEach(b => b.classList.remove('active'));
        elements.tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetTab = btn.getAttribute('data-tab');
        const pane = document.getElementById(targetTab);
        if (pane) pane.classList.add('active');
      });
    });
  }

  // -------------------------------------------------------------------------
  // 18. NOTIFICACIÓN TOAST
  // -------------------------------------------------------------------------
  let toastTimeout;
  function showToast(msg) {
    if (!elements.toastNotice) return;
    elements.toastMessage.textContent = msg;
    elements.toastNotice.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      elements.toastNotice.classList.remove('show');
    }, 2800);
  }

  // Arrancar aplicación cuando el DOM esté listo
  // Limita el foco al diálogo visible y lo devuelve al control que lo abrió.
  function setDialog(dialog, open) {
    dialog.classList.toggle('active', open);
    for (const section of document.querySelectorAll('body > header, body > main, body > footer')) {
      section.inert = open;
    }
    const roster = dialog === elements.rosterModal;
    if (!open) {
      (roster ? elements.btnOpenRosterModal : elements.btnChangeModel).focus({ preventScroll: true });
    } else if (roster) {
      elements.btnCloseRosterModal.focus({ preventScroll: true });
    }
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (elements.rosterModal.classList.contains('active')) {
      elements.btnCloseRosterModal.click();
    } else if (elements.modelPickerModal.classList.contains('active')) {
      if (state.hasPickedInitialModel) elements.btnCloseModal.click();
      else renderModalFamiliesStep();
    }
  });

  document.addEventListener('DOMContentLoaded', init);

})();
