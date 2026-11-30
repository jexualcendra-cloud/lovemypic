/**
 * LoveMyPic - Bilingual Dictionary & i18n Engine (EN / ES)
 * Default Language: EN (Optimized for high global AdSense RPM)
 */

const TRANSLATIONS = {
  en: {
    // Meta & SEO
    meta_title: "LoveMyPic - Free Online Image Compressor, WebP Converter & Resizer",
    meta_desc: "Compress, convert to WebP/JPG/PNG, and resize images online for free. 100% private client-side processing in your browser—no uploads required.",

    // Header & Navigation
    nav_compress: "Compress Image",
    nav_convert: "Convert to WebP",
    nav_resize: "Resize Image",
    nav_more_tools: "Specialized Tools",
    nav_compress_jpg: "Compress JPG",
    nav_png_to_webp: "PNG to WebP",
    nav_resize_social: "Resize for Social",
    nav_ecommerce: "E-Commerce Optimizer",
    footer_specialized_title: "Specialized Tools",
    privacy_pill: "100% Client-Side Privacy",

    // Hero dynamic content per tool
    hero_badge_compress: "SMART LOSSY & LOSSLESS COMPRESSION",
    hero_title_compress: "Compress Images with <span class='text-[#E5322D]'>Zero Visual Loss</span>",
    hero_sub_compress: "Reduce JPG, PNG, and WebP file sizes by up to 80% directly in your browser. Fast, free, and 100% private.",

    hero_badge_convert: "NEXT-GEN FORMAT CONVERTER",
    hero_title_convert: "Convert Images to <span class='text-[#E5322D]'>WebP, JPG or PNG</span>",
    hero_sub_convert: "Boost your website speed and Core Web Vitals by converting heavy images into modern, lightweight formats in seconds.",

    hero_badge_resize: "PRECISION IMAGE RESIZER",
    hero_title_resize: "Resize Images to <span class='text-[#E5322D]'>Exact Dimensions</span>",
    hero_sub_resize: "Scale photos by pixel width, height, or percentage while preserving aspect ratio and crystal-clear sharpness.",

    // Tool Controls
    ctrl_quality_label: "Compression Quality",
    ctrl_quality_hint: "Recommended: 80% (Best balance of size & quality)",
    ctrl_format_label: "Target Output Format",
    ctrl_format_auto: "Keep Original Format",
    ctrl_format_webp: "WebP (Best for Web & SEO)",
    ctrl_format_jpeg: "JPG / JPEG (Smallest photos)",
    ctrl_format_png: "PNG (Lossless / Transparency)",
    ctrl_resize_mode: "Resize Mode",
    ctrl_mode_dimensions: "By Max Dimensions (px)",
    ctrl_mode_percent: "By Percentage (%)",
    ctrl_max_width: "Max Width (px)",
    ctrl_max_height: "Max Height (px)",
    ctrl_scale_percent: "Scale Percentage",
    ctrl_maintain_aspect: "Locked aspect ratio (prevents stretching)",
    btn_reprocess: "Apply Settings to All",

    // Dropzone
    drop_title: "Drop your images here, or <span class='text-[#E5322D] underline'>browse files</span>",
    drop_subtitle: "Supports batch processing of JPG, PNG, and WebP (Up to 50MB per image)",
    drop_cta: "Select Images",
    drop_security_note: "Your files never leave your device. Processed locally via HTML5 Canvas.",

    // Queue & Results Summary
    results_heading: "Processed Images",
    results_saved_total: "Total saved:",
    btn_add_more: "Add More",
    btn_clear_all: "Clear All",
    btn_download_zip: "Download All (.ZIP)",
    btn_download_single: "Download",
    status_processing: "Optimizing...",
    status_done: "Optimized",
    status_already_optimal: "Kept optimal",

    // Ad Placeholders
    ad_label: "Advertisement — Google AdSense",
    ad_leaderboard_desc: "Responsive Leaderboard Banner (728×90 / 320×100)",
    ad_sidebar_desc: "Skyscraper Ad Unit (160×600 / 300×600)",
    ad_infeed_desc: "In-Article Responsive Ad Unit (Fluid / 336×280)",

    // SEO Section: How It Works
    how_badge: "SIMPLE & INSTANT WORKFLOW",
    how_title: "How <span translate='no' class='notranslate'>LoveMyPic</span> Works in 3 Easy Steps",
    how_subtitle: "No account registration, no watermarks, and no waiting in server queues.",
    step1_title: "1. Select or Drag Images",
    step1_desc: "Choose multiple JPG, PNG, or WebP files from your computer or mobile phone and drop them into the tool.",
    step2_title: "2. Instant Browser Magic",
    step2_desc: "Our HTML5 Canvas engine compresses, converts, or resizes your photos locally using your device's hardware.",
    step3_title: "3. Download Individual or ZIP",
    step3_desc: "Inspect the exact file size savings and download your optimized images individually or packaged in a single ZIP file.",

    // SEO Section: Benefits
    ben_badge: "WHY OPTIMIZE IMAGES?",
    ben_title: "Supercharge Your Website, Store & Social Media",
    ben_subtitle: "Unoptimized images are the #1 cause of slow websites and high bounce rates. <span translate='no' class='notranslate'>LoveMyPic</span> solves this instantly.",
    ben1_title: "Higher Google SEO & Core Web Vitals",
    ben1_desc: "Faster Largest Contentful Paint (LCP) directly improves your Google search rankings and mobile user experience.",
    ben2_title: "Boost E-Commerce Conversions",
    ben2_desc: "Shopify, WooCommerce, and Amazon product pages load 3x faster with WebP images, reducing cart abandonment.",
    ben3_title: "100% Privacy & Zero Cloud Uploads",
    ben3_desc: "Unlike traditional tools, your confidential photos and client assets are never uploaded to any external server.",
    ben4_title: "Save Bandwidth & Storage Costs",
    ben4_desc: "Cut hosting bandwidth usage and email attachment sizes by up to 80% without noticeable quality degradation.",

    // FAQ Section
    faq_badge: "FREQUENTLY ASKED QUESTIONS",
    faq_title: "Everything You Need to Know About Image Optimization",
    faq1_q: "Is <span translate='no' class='notranslate'>LoveMyPic</span> completely free to use?",
    faq1_a: "Yes! <span translate='no' class='notranslate'>LoveMyPic</span> is 100% free with no hidden paywalls, daily limits, or watermarks. You can compress, convert, and resize as many images as you need.",
    faq2_q: "Are my images uploaded to a server?",
    faq2_a: "No. <span translate='no' class='notranslate'>LoveMyPic</span> runs entirely inside your web browser using HTML5 Canvas and Web Workers. Your images never leave your computer or phone, guaranteeing maximum privacy and instant speed.",
    faq3_q: "Why should I convert my images to WebP?",
    faq3_a: "WebP is a modern image format developed by Google that provides superior lossless and lossy compression. WebP reduces file size by up to 35% compared to JPG and between 50% and 80% compared to PNG while maintaining transparency and visual quality.",
    faq4_q: "Does compressing images reduce their visual quality?",
    faq4_a: "At our default 80% smart quality setting, compression removes redundant metadata and optimizes color quantization with virtually zero visible difference to the human eye.",
    faq5_q: "Can I process multiple images at the same time?",
    faq5_a: "Absolutely. You can drag and drop dozens of images at once and download all optimized results together with a single click using our built-in ZIP archiver.",

    // Footer
    footer_tagline: "Made with ❤️ for creators, developers, marketers, and e-commerce owners worldwide. 100% in-browser image optimization.",
    footer_tools_title: "Quick Tools",
    footer_legal_title: "Company & Legal",
    footer_link_privacy: "Privacy Policy",
    footer_link_terms: "Terms & Conditions",
    footer_link_about: "About Us",
    footer_link_contact: "Contact",
    footer_copyright: "© 2026 <span translate='no' class='notranslate'>LoveMyPic.com</span>. All rights reserved. Zero-Upload Client-Side Architecture.",
    back_to_tools: "← Back to Image Tools"
  },

  es: {
    // Meta & SEO
    meta_title: "LoveMyPic - Comprimir Imágenes, Convertir a WebP y Redimensionar Gratis",
    meta_desc: "Comprime, convierte a WebP/JPG/PNG y redimensiona tus imágenes gratis online. Procesamiento 100% privado en tu navegador sin subir archivos a servidores.",

    // Header & Navigation
    nav_compress: "Comprimir Imagen",
    nav_convert: "Convertir a WebP",
    nav_resize: "Redimensionar",
    nav_more_tools: "Herramientas Especializadas",
    nav_compress_jpg: "Comprimir JPG",
    nav_png_to_webp: "PNG a WebP",
    nav_resize_social: "Redimensionar para Redes",
    nav_ecommerce: "Optimizar para Tiendas",
    footer_specialized_title: "Herramientas Especializadas",
    privacy_pill: "100% Privado en tu Navegador",

    // Hero dynamic content per tool
    hero_badge_compress: "COMPRESIÓN INTELIGENTE SIN PÉRDIDA VISUAL",
    hero_title_compress: "Comprime tus Imágenes con <span class='text-[#E5322D]'>Máxima Calidad</span>",
    hero_sub_compress: "Reduce el peso de tus archivos JPG, PNG y WebP hasta un 80% directamente en tu navegador. Rápido, gratis y 100% seguro.",

    hero_badge_convert: "CONVERSOR DE FORMATOS DE NUEVA GENERACIÓN",
    hero_title_convert: "Convierte Imágenes a <span class='text-[#E5322D]'>WebP, JPG o PNG</span>",
    hero_sub_convert: "Acelera tu sitio web y mejora tu SEO convirtiendo imágenes pesadas a formatos modernos y ultraligeros en segundos.",

    hero_badge_resize: "REDIMENSIONADOR DE PRECISIÓN",
    hero_title_resize: "Redimensiona Imágenes al <span class='text-[#E5322D]'>Tamaño Exacto</span>",
    hero_sub_resize: "Ajusta el ancho, alto en píxeles o escala por porcentaje manteniendo la proporción original y una nitidez perfecta.",

    // Tool Controls
    ctrl_quality_label: "Calidad de Compresión",
    ctrl_quality_hint: "Recomendado: 80% (Equilibrio ideal entre peso y nitidez)",
    ctrl_format_label: "Formato de Salida",
    ctrl_format_auto: "Mantener Formato Original",
    ctrl_format_webp: "WebP (Ideal para Web y SEO)",
    ctrl_format_jpeg: "JPG / JPEG (Fotos más ligeras)",
    ctrl_format_png: "PNG (Sin pérdida / Transparencia)",
    ctrl_resize_mode: "Modo de Redimensión",
    ctrl_mode_dimensions: "Por Dimensiones Máx. (px)",
    ctrl_mode_percent: "Por Porcentaje (%)",
    ctrl_max_width: "Ancho Máx. (px)",
    ctrl_max_height: "Alto Máx. (px)",
    ctrl_scale_percent: "Porcentaje de Escala",
    ctrl_maintain_aspect: "Proporción bloqueada (evita deformaciones)",
    btn_reprocess: "Aplicar Cambios a Todas",

    // Dropzone
    drop_title: "Arrastra y suelta tus imágenes aquí, o <span class='text-[#E5322D] underline'>explora tus archivos</span>",
    drop_subtitle: "Soporta selección múltiple de JPG, PNG y WebP (Hasta 50MB por imagen)",
    drop_cta: "Seleccionar Imágenes",
    drop_security_note: "Tus fotos nunca salen de tu dispositivo. Procesado localmente con HTML5 Canvas.",

    // Queue & Results Summary
    results_heading: "Imágenes Procesadas",
    results_saved_total: "Ahorro total:",
    btn_add_more: "Añadir Más",
    btn_clear_all: "Limpiar Todo",
    btn_download_zip: "Descargar Todo (.ZIP)",
    btn_download_single: "Descargar",
    status_processing: "Optimizando...",
    status_done: "Optimizada",
    status_already_optimal: "Ya óptima",

    // Ad Placeholders
    ad_label: "Publicidad — Google AdSense",
    ad_leaderboard_desc: "Banner Horizontal Responsivo (728×90 / 320×100)",
    ad_sidebar_desc: "Espacio Lateral Vertical (160×600 / 300×600)",
    ad_infeed_desc: "Bloque Publicitario Entre Secciones (Adaptable / 336×280)",

    // SEO Section: How It Works
    how_badge: "FLUJO DE TRABAJO RÁPIDO Y SENCILLO",
    how_title: "Cómo funciona <span translate='no' class='notranslate'>LoveMyPic</span> en 3 pasos",
    how_subtitle: "Sin registros, sin marcas de agua y sin colas de espera en servidores externos.",
    step1_title: "1. Arrastra tus Imágenes",
    step1_desc: "Selecciona múltiples archivos JPG, PNG o WebP desde tu celular o computadora y suéltalos en la zona de carga.",
    step2_title: "2. Procesamiento Instantáneo",
    step2_desc: "Nuestro motor HTML5 Canvas comprime, convierte o redimensiona tus fotos localmente al instante.",
    step3_title: "3. Descarga Individual o en ZIP",
    step3_desc: "Comprueba el porcentaje exacto de ahorro y descarga tus imágenes una por una o todas juntas en un archivo ZIP.",

    // SEO Section: Benefits
    ben_badge: "¿POR QUÉ OPTIMIZAR TUS IMÁGENES?",
    ben_title: "Potencia tu Web, Tienda Online y Redes Sociales",
    ben_subtitle: "Las imágenes pesadas son la causa #1 de sitios lentos. <span translate='no' class='notranslate'>LoveMyPic</span> lo resuelve en un clic.",
    ben1_title: "Mejor Posicionamiento SEO en Google",
    ben1_desc: "Mejorar el tiempo de carga (Core Web Vitals y LCP) impulsa directamente tu visibilidad en los resultados de búsqueda.",
    ben2_title: "Aumenta Ventas en tu E-Commerce",
    ben2_desc: "Tiendas en Shopify, WooCommerce o MercadoLibre cargan hasta 3 veces más rápido con imágenes WebP optimizadas.",
    ben3_title: "Privacidad Total (Cero Subidas a la Nube)",
    ben3_desc: "A diferencia de otras webs, tus fotografías personales o de clientes jamás se suben a ningún servidor externo.",
    ben4_title: "Ahorra Espacio y Ancho de Banda",
    ben4_desc: "Reduce el consumo de tu hosting y envía archivos adjuntos por correo o WhatsApp sin perder nitidez.",

    // FAQ Section
    faq_badge: "PREGUNTAS FRECUENTES (FAQ)",
    faq_title: "Todo lo que necesitas saber sobre <span translate='no' class='notranslate'>LoveMyPic</span>",
    faq1_q: "¿Es <span translate='no' class='notranslate'>LoveMyPic</span> completamente gratis?",
    faq1_a: "¡Sí! <span translate='no' class='notranslate'>LoveMyPic</span> es 100% gratuito, sin límites diarios ocultos, sin suscripciones y sin marcas de agua. Puedes optimizar tantas imágenes como necesites.",
    faq2_q: "¿Mis imágenes se suben a algún servidor en internet?",
    faq2_a: "Nunca. Todo el procesamiento ocurre 100% del lado del cliente (en tu propio navegador) mediante la API HTML5 Canvas. Tus archivos jamás salen de tu computadora o móvil.",
    faq3_q: "¿Por qué conviene convertir imágenes a formato WebP?",
    faq3_a: "WebP es el formato moderno desarrollado por Google que reduce el peso hasta un 35% respecto a JPG y entre un 50% y 80% respecto a PNG, manteniendo fondo transparente y gran fidelidad visual.",
    faq4_q: "¿Perderán calidad visual mis fotografías al comprimirlas?",
    faq4_a: "Con nuestro ajuste inteligente recomendado del 80%, se eliminan datos redundantes logrando una reducción drástica de peso sin diferencia perceptible para el ojo humano.",
    faq5_q: "¿Puedo procesar varias imágenes al mismo tiempo?",
    faq5_a: "Por supuesto. Nuestro sistema soporta procesamiento por lotes (batch) y te permite descargar todas tus imágenes optimizadas en un solo paquete .ZIP.",

    // Footer
    footer_tagline: "Creado con ❤️ para diseñadores, desarrolladores, creadores de contenido y tiendas online. Optimización 100% en tu navegador.",
    footer_tools_title: "Herramientas",
    footer_legal_title: "Legal y Empresa",
    footer_link_privacy: "Política de Privacidad",
    footer_link_terms: "Términos y Condiciones",
    footer_link_about: "Sobre Nosotros",
    footer_link_contact: "Contacto",
    footer_copyright: "© 2026 <span translate='no' class='notranslate'>LoveMyPic.com</span>. Todos los derechos reservados. Procesamiento 100% Local.",
    back_to_tools: "← Volver a las Herramientas"
  }
};

class I18nManager {
  constructor() {
    const saved = localStorage.getItem("lovemypic_lang");
    const browserLang = navigator.language && navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
    // Default to EN for primary AdSense RPM unless user previously chose ES
    this.currentLang = saved || "en";
    this.listeners = [];
  }

  t(key) {
    const dict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || "";
  }

  setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    this.currentLang = lang;
    localStorage.setItem("lovemypic_lang", lang);
    document.documentElement.lang = lang;
    this.applyTranslations();
    this.updateSwitcherUI();
    this.listeners.forEach((cb) => cb(lang));
  }

  onChange(callback) {
    this.listeners.push(callback);
  }

  applyTranslations() {
    // Text content elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = this.t(key);
      if (val) el.textContent = val;
    });

    // HTML content elements (for highlighted spans)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = this.t(key);
      if (val) el.innerHTML = val;
    });

    // Toggle language-specific blocks on legal/company pages
    document.querySelectorAll("[data-lang-section]").forEach((el) => {
      const sectionLang = el.getAttribute("data-lang-section");
      el.classList.toggle("hidden", sectionLang !== this.currentLang);
    });

    // Update page title & meta description dynamically if on main page
    if (document.querySelector("meta[name='description']") && document.body.dataset.page === "home") {
      document.title = this.t("meta_title");
      document.querySelector("meta[name='description']").setAttribute("content", this.t("meta_desc"));
    }
  }

  updateSwitcherUI() {
    const btnEn = document.getElementById("lang-en");
    const btnEs = document.getElementById("lang-es");
    if (!btnEn || !btnEs) return;

    if (this.currentLang === "en") {
      btnEn.className = "px-2.5 py-1 text-xs font-bold rounded-md bg-[#E5322D] text-white shadow-sm transition-all";
      btnEs.className = "px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition-all";
    } else {
      btnEs.className = "px-2.5 py-1 text-xs font-bold rounded-md bg-[#E5322D] text-white shadow-sm transition-all";
      btnEn.className = "px-2.5 py-1 text-xs font-semibold rounded-md text-slate-600 hover:text-slate-900 transition-all";
    }
  }

  init() {
    document.documentElement.lang = this.currentLang;
    this.applyTranslations();
    this.updateSwitcherUI();

    const btnEn = document.getElementById("lang-en");
    const btnEs = document.getElementById("lang-es");
    if (btnEn) btnEn.addEventListener("click", () => this.setLanguage("en"));
    if (btnEs) btnEs.addEventListener("click", () => this.setLanguage("es"));
  }
}

window.i18n = new I18nManager();
