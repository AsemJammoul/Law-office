// Mobile Menu with aria-expanded sync
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

function setMenuOpen(isOpen) {
  if (!navLinks || !menuBtn) return;
  navLinks.classList.toggle('open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

// Dynamic Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Fallback check for cached failed image loads
document.querySelectorAll('.brand-logo img, .logo-showcase img').forEach(img => {
  if (img.complete && img.naturalWidth === 0) {
    img.parentElement.classList.add('is-fallback');
  }
});

document.querySelectorAll('.hero-bg-img').forEach(img => {
  if (img.complete && img.naturalWidth === 0) {
    img.style.display = 'none';
  }
});

// Services Page: Filter Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const mediaCards = document.querySelectorAll('.media-card');

if (tabBtns.length && mediaCards.length) {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const filter = btn.dataset.filter;
      mediaCards.forEach(card => {
        const show = filter === 'all' || card.dataset.type === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

// Services Page: Article Modal
const modal = document.getElementById('articleModal');
const openBtn = document.getElementById('openArticleBtn');
const closeBtn = document.getElementById('closeModalBtn');

function setModalOpen(isOpen) {
  if (!modal || !openBtn || !closeBtn) return;
  modal.classList.toggle('open', isOpen);
  modal.setAttribute('aria-hidden', String(!isOpen));
  openBtn.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) {
    closeBtn.focus();
  } else {
    openBtn.focus();
  }
}

if (modal && openBtn && closeBtn) {
  openBtn.addEventListener('click', () => setModalOpen(true));
  closeBtn.addEventListener('click', () => setModalOpen(false));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) setModalOpen(false);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modal && modal.classList.contains('open')) setModalOpen(false);
    if (navLinks && navLinks.classList.contains('open')) setMenuOpen(false);
  }
});

// Consultation Page: Free Consultation -> WhatsApp Business (0959306421)
const consultForm = document.getElementById('consultForm');
if (consultForm) {
  const WA_NUMBER = '963959306421';
  const radioInputs = consultForm.querySelectorAll('input[name="consultType"]');
  const optionCards = consultForm.querySelectorAll('.option-card');
  const summaryPrice = document.getElementById('summaryPrice');
  const summaryDuration = document.getElementById('summaryDuration');
  const summarySla = document.getElementById('summarySla');
  const appointmentBox = document.getElementById('appointmentBox');
  const preferredDate = document.getElementById('preferredDate');
  const preferredTime = document.getElementById('preferredTime');
  const feedback = document.getElementById('formFeedback');

  function syncConsultationUI() {
    const selected = consultForm.querySelector('input[name="consultType"]:checked');
    if (!selected) return;

    optionCards.forEach(card => card.classList.remove('selected'));
    const parentCard = selected.closest('.option-card');
    if (parentCard) parentCard.classList.add('selected');

    if (summaryPrice) summaryPrice.textContent = selected.dataset.price || 'مجانية حالياً';
    if (summaryDuration) summaryDuration.textContent = selected.dataset.duration || '';
    if (summarySla) summarySla.textContent = selected.dataset.sla || '';

    const isOffice = selected.dataset.office === 'true';
    if (appointmentBox) appointmentBox.classList.toggle('visible', isOffice);
    if (preferredDate) preferredDate.required = isOffice;
  }

  radioInputs.forEach(input => input.addEventListener('change', syncConsultationUI));
  syncConsultationUI();

  consultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const selected = consultForm.querySelector('input[name="consultType"]:checked');
    const consultType = selected ? selected.value : 'استشارة قانونية';
    const price = selected ? (selected.dataset.price || 'مجانية حالياً') : 'مجانية حالياً';
    const sla = selected ? (selected.dataset.sla || '') : '';
    const isOffice = selected && selected.dataset.office === 'true';

    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const caseType = document.getElementById('caseType').value;
    const caseMsg = document.getElementById('caseMsg').value.trim();

    const lines = [
      'طلب استشارة قانونية مجانية — مكتب المحامي عاصم فؤاد جمول',
      '────────────────────',
      `- نوع الاستشارة: ${consultType}`,
      `- التكلفة: ${price}`,
      ...(sla ? [`- مدة الرد المتوقعة: ${sla}`] : []),
      `- اسم العميل: ${name}`,
      `- رقم الهاتف / الواتساب: ${phone}`,
      `- الاختصاص القانوني: ${caseType}`
    ];

    if (isOffice) {
      const dateVal = preferredDate ? preferredDate.value : '';
      const timeVal = preferredTime ? preferredTime.value : '';
      if (dateVal) lines.push(`- التاريخ المفضل للزيارة: ${dateVal}`);
      if (timeVal) lines.push(`- الوقت المفضل للزيارة: ${timeVal}`);
    }

    lines.push(`- ملخص الاستشارة: ${caseMsg}`);
    lines.push('────────────────────');
    lines.push('يرجى مراجعة تفاصيل الاستشارة والتواصل لتحديد الموعد المناسب.');

    const rawMessage = lines.join('\n');
    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(rawMessage)}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    if (feedback) {
      feedback.innerHTML =
        `تم تجهيز تفاصيل استشارتك وإرسالها إلى واتساب أعمال المكتب (0959306421). ` +
        `إذا لم تُفتح نافذة واتساب تلقائياً، يمكنك <a href="${waUrl}" target="_blank" rel="noopener noreferrer">الضغط هنا لفتح المحادثة مباشرةً</a>.`;
      feedback.classList.add('visible');
    }
  });
}