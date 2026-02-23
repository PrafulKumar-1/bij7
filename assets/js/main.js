const translations = {
  en: {
    requestQuote: 'Request Quote',
    requestBulkQuote: 'Request Bulk Quote',
    downloadCatalog: 'Download Product Catalog',
    homeTitle: 'Premium Dehydrated Ingredients Exported from India to the World',
    homeSub: 'Reliable Bulk Supply | International Quality Standards | Export Compliant',
    productsNav: 'Products',
    qualityNav: 'Quality',
    exportNav: 'Export Process',
    globalNav: 'Global Presence',
    aboutNav: 'About',
    contactNav: 'Contact'
  },
  es: {
    requestQuote: 'Solicitar Cotizacion',
    requestBulkQuote: 'Solicitar Cotizacion al Por Mayor',
    downloadCatalog: 'Descargar Catalogo',
    homeTitle: 'Ingredientes deshidratados premium exportados de India al mundo',
    homeSub: 'Suministro confiable | Estandares internacionales | Cumplimiento exportador',
    productsNav: 'Productos',
    qualityNav: 'Calidad',
    exportNav: 'Proceso Exportador',
    globalNav: 'Presencia Global',
    aboutNav: 'Nosotros',
    contactNav: 'Contacto'
  },
  ar: {
    requestQuote: 'طلب عرض سعر',
    requestBulkQuote: 'طلب عرض سعر للكميات',
    downloadCatalog: 'تحميل الكتالوج',
    homeTitle: 'مكونات مجففة فاخرة مصدرة من الهند الى العالم',
    homeSub: 'توريد موثوق | معايير جودة دولية | التزام تصديري',
    productsNav: 'المنتجات',
    qualityNav: 'الجودة',
    exportNav: 'عملية التصدير',
    globalNav: 'الحضور العالمي',
    aboutNav: 'من نحن',
    contactNav: 'اتصل بنا'
  }
};

const rates = {
  USD: 1,
  EUR: 0.92,
  INR: 83.0
};

const currencySymbols = {
  USD: '$',
  EUR: 'EUR ',
  INR: 'INR '
};

function setupReveal() {
  const revealNodes = document.querySelectorAll('.reveal');
  if (!revealNodes.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealNodes.forEach(node => observer.observe(node));
}

function setupLanguage() {
  const languageSelect = document.querySelector('[data-language-select]');
  if (!languageSelect) return;

  const applyLanguage = lang => {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.removeAttribute('dir');
    }

    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });
  };

  const stored = localStorage.getItem('site-language') || 'en';
  languageSelect.value = stored;
  applyLanguage(stored);

  languageSelect.addEventListener('change', () => {
    localStorage.setItem('site-language', languageSelect.value);
    applyLanguage(languageSelect.value);
  });
}

function setupCurrency() {
  const currencySelect = document.querySelector('[data-currency-select]');
  if (!currencySelect) return;

  const renderPrices = currency => {
    document.querySelectorAll('[data-base-usd]').forEach(node => {
      const usd = Number(node.getAttribute('data-base-usd'));
      const multiplier = rates[currency] || rates.USD;
      const converted = usd * multiplier;
      const rounded = currency === 'INR' ? Math.round(converted) : converted.toFixed(2);
      node.textContent = `${currencySymbols[currency] || '$'}${rounded}`;
    });

    const dateNode = document.querySelector('[data-rate-date]');
    if (dateNode) {
      dateNode.textContent = `Indicative conversion reference: 16 Feb 2026`;
    }
  };

  const stored = localStorage.getItem('site-currency') || 'USD';
  currencySelect.value = stored;
  renderPrices(stored);

  currencySelect.addEventListener('change', () => {
    localStorage.setItem('site-currency', currencySelect.value);
    renderPrices(currencySelect.value);
  });
}

function setupMapInteractions() {
  const points = [...document.querySelectorAll('.map-point')];
  const chips = [...document.querySelectorAll('.country-chip')];
  if (!points.length) return;

  const setActive = country => {
    points.forEach(point => {
      point.classList.toggle('active', point.dataset.country === country);
    });
    chips.forEach(chip => {
      chip.classList.toggle('active', chip.dataset.country === country);
    });
  };

  points.forEach(point => {
    point.addEventListener('mouseenter', () => setActive(point.dataset.country));
    point.addEventListener('focus', () => setActive(point.dataset.country));
  });

  chips.forEach(chip => {
    chip.addEventListener('mouseenter', () => setActive(chip.dataset.country));
    chip.addEventListener('focus', () => setActive(chip.dataset.country));
    chip.addEventListener('click', () => setActive(chip.dataset.country));
  });

  setActive(points[0].dataset.country);
}

function highlightActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;

  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === page) {
      link.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupReveal();
  setupLanguage();
  setupCurrency();
  setupMapInteractions();
  highlightActiveNav();
});
