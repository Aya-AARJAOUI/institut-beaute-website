(() => {
  'use strict';

  const config = window.MAISON_CONFIG || {};
  const priceCategories = [
    { name: 'Visage', entries: [['Soin éclat essentiel', '45 min', '65 €'], ['Soin hydratation profonde', '60 min', '85 €'], ['Rituel signature Élya', '75 min', '110 €']] },
    { name: 'Corps & détente', entries: [['Massage relaxant', '60 min', '85 €'], ['Massage aux huiles précieuses', '90 min', '120 €'], ['Gommage corps & enveloppement', '75 min', '105 €']] },
    { name: 'Beauté & finition', entries: [['Manucure soin', '40 min', '35 €'], ['Beauté des pieds', '50 min', '49 €'], ['Épilation — demi-jambes', '25 min', '24 €']] },
  ];

  document.querySelectorAll('[data-config="city"]').forEach((node) => { node.textContent = config.city || 'Créteil'; });
  document.querySelectorAll('[data-config="cityUpper"]').forEach((node) => { node.textContent = (config.city || 'Créteil').toLocaleUpperCase('fr-FR'); });
  document.querySelectorAll('[data-config="address"]').forEach((node) => { node.textContent = config.address || '12 rue des Écoles, 94000 Créteil'; });
  document.querySelectorAll('[data-config="phone"]').forEach((node) => { node.textContent = config.phone || '+33 1 84 80 24 60'; });
  document.querySelectorAll('[data-phone-link]').forEach((node) => { node.href = `tel:${config.phoneLink || '+33184802460'}`; });
  document.querySelectorAll('[data-map-link]').forEach((node) => { node.href = config.maps || '#'; });
  document.querySelectorAll('[data-instagram-link]').forEach((node) => { node.href = config.instagram || '#'; });
  const whatsappMessage = encodeURIComponent(`Bonjour ${config.name || 'Maison Élya'}, je souhaite prendre rendez-vous.`);
  document.querySelectorAll('[data-whatsapp-link]').forEach((node) => { node.href = `https://wa.me/${config.whatsapp || '33184802460'}?text=${whatsappMessage}`; });
  document.getElementById('current-year').textContent = new Date().getFullYear();

  const hoursList = document.getElementById('hours-list');
  if (hoursList && Array.isArray(config.hours)) {
    hoursList.replaceChildren(...config.hours.map(([day, hours]) => {
      const row = document.createElement('div');
      row.className = 'hours-row';
      const dayLabel = document.createElement('span');
      const hoursLabel = document.createElement('span');
      dayLabel.textContent = day;
      hoursLabel.textContent = hours;
      row.append(dayLabel, hoursLabel);
      return row;
    }));
  }

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Ouvrir le menu');
    navigation?.classList.remove('nav-open');
  };
  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    navigation?.classList.toggle('nav-open', isOpen);
  });
  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

  const tabs = [...document.querySelectorAll('[data-price-tab]')];
  const priceList = document.getElementById('price-list');
  const renderPrices = (index) => {
    const category = priceCategories[index];
    if (!category || !priceList) return;
    tabs.forEach((tab, tabIndex) => {
      const selected = tabIndex === index;
      tab.classList.toggle('selected', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });
    priceList.setAttribute('aria-labelledby', tabs[index].id);
    priceList.replaceChildren(...category.entries.map(([name, duration, price]) => {
      const row = document.createElement('div');
      row.className = 'price-row';
      const details = document.createElement('div');
      const title = document.createElement('strong');
      const time = document.createElement('span');
      const amount = document.createElement('b');
      title.textContent = name;
      time.textContent = duration;
      amount.textContent = price;
      details.append(title, time);
      row.append(details, amount);
      return row;
    }));
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => renderPrices(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + direction + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      renderPrices(nextIndex);
    });
  });

  const contactForm = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const formData = new FormData(contactForm);
    const subject = encodeURIComponent(`Demande de rendez-vous — ${formData.get('name')}`);
    const body = encodeURIComponent(`Bonjour ${config.name || 'Maison Élya'},\n\n${formData.get('message')}\n\nNom : ${formData.get('name')}\nE-mail : ${formData.get('email')}\nTéléphone : ${formData.get('phone') || 'Non renseigné'}\nPrestation souhaitée : ${formData.get('service') || 'À définir'}\n\nMerci !`);
    window.location.href = `mailto:${config.email || 'bonjour@maison-elya.fr'}?subject=${subject}&body=${body}`;
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.textContent = 'Votre application e-mail va s’ouvrir avec votre demande préremplie. À très vite !';
    }
    contactForm.reset();
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.body.classList.add('motion-ready');
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }
})();
