document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  function setMenuOpen(isOpen) {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => setMenuOpen(!navLinks.classList.contains('open')));
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  document.querySelectorAll('.brand-logo img, .logo-showcase img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) img.parentElement.classList.add('is-fallback');
  });
  const heroBg = document.querySelector('.hero-bg-img');
  if (heroBg && heroBg.complete && heroBg.naturalWidth === 0) heroBg.style.display = 'none';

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

  const modal = document.getElementById('articleModal');
  const openBtn = document.getElementById('openArticleBtn');
  const closeBtn = document.getElementById('closeModalBtn');

  function setModalOpen(isOpen) {
    if (!modal || !openBtn || !closeBtn) return;
    modal.classList.toggle('open', isOpen);
    modal.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) closeBtn.focus();
    else openBtn.focus();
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

  const consultForm = document.getElementById('consultForm');
  const consultRadios = document.querySelectorAll('input[name="consultType"]');
  if (consultForm && consultRadios.length) {
    const optionCards = document.querySelectorAll('.option-card');
    const summaryPrice = document.getElementById('summaryPrice');
    const summaryDuration = document.getElementById('summaryDuration');
    const summarySla = document.getElementById('summarySla');
    const appointmentBox = document.getElementById('appointmentBox');
    const preferredDate = document.getElementById('preferredDate');
    const preferredTime = document.getElementById('preferredTime');
    const formFeedback = document.getElementById('formFeedback');

    function updateConsultationUI() {
      const selected = document.querySelector('input[name="consultType"]:checked');
      if (!selected) return;
      optionCards.forEach(card => card.classList.toggle('selected', card.contains(selected)));
      summaryPrice.textContent = selected.dataset.price;
      summaryDuration.textContent = selected.dataset.duration;
      summarySla.textContent = selected.dataset.sla;

      const isOffice = selected.dataset.office === 'true';
      appointmentBox.classList.toggle('visible', isOffice);
      preferredDate.required = isOffice;
      if (!isOffice) {
        preferredDate.value = '';
        preferredTime.value = '';
      }
    }

    consultRadios.forEach(radio => radio.addEventListener('change', updateConsultationUI));
    updateConsultationUI();

    preferredDate.setAttribute('min', new Date().toISOString().split('T')[0]);

    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selected = document.querySelector('input[name="consultType"]:checked');
      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const caseType = document.getElementById('caseType').value;
      const msg = document.getElementById('caseMsg').value.trim();
      const paymentMethod = document.getElementById('paymentMethod').value;
      const transactionId = document.getElementById('transactionId').value.trim();
      const isOffice = selected && selected.dataset.office === 'true';
      const dateVal = preferredDate.value.trim();
      const timeVal = preferredTime.value.trim();

      if (!selected || !name || !phone || !msg || !transactionId) return;
      if (isOffice && !dateVal) {
        preferredDate.focus();
        return;
      }

      const lines = [
        'طلب تأكيد وحجز استشارة قانونية — مكتب المحامي عاصم فؤاد جمول',
        '────────────────────',
        `• نوع الاستشارة: ${selected.value}`,
        `• القيمة: ${selected.dataset.price}`,
        `• مدة الرد المتوقعة: ${selected.dataset.sla}`,
        `• اسم العميل: ${name}`,
        `• رقم الهاتف / الواتساب: ${phone}`,
        `• الاختصاص: ${caseType}`
      ];

      if (isOffice) {
        const appointmentText = timeVal ? `${dateVal} — الساعة ${timeVal}` : dateVal;
        lines.push(`• الموعد المفضل في المكتب: ${appointmentText}`);
      }

      lines.push(
        `• وسيلة الدفع الإلكتروني: ${paymentMethod}`,
        `• رقم عملية التحويل (Transaction ID): ${transactionId}`,
        `• ملخص الاستشارة: ${msg}`,
        '────────────────────',
        'يرجى تأكيد استلام رقم عملية التحويل وإرسال التذكير النهائي بالموعد.'
      );

      const waUrl = `https://wa.me/963959306421?text=${encodeURIComponent(lines.join('\n'))}`;

      formFeedback.textContent = '';
      formFeedback.appendChild(document.createTextNode(
        'تم تجهيز طلب الحجز بنجاح! سيتم إرسال رسالة تأكيد وتذكير بتفاصيل الاستشارة والموعد عبر واتساب على الرقم 0959306421 حصراً. إذا لم يُفتح واتساب تلقائياً، '
      ));
      const fallbackLink = document.createElement('a');
      fallbackLink.href = waUrl;
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      fallbackLink.textContent = 'اضغط هنا لفتح واتساب';
      formFeedback.appendChild(fallbackLink);
      formFeedback.classList.add('visible');

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});