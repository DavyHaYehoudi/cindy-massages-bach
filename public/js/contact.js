/* ==========================================================================
   Formulaire de contact — envoi via EmailJS
   Les variables envoyées au modèle EmailJS sont :
   {{name}}  {{firstname}}  {{email}}  {{tel}}  {{message}}  {{reply_to}}
   ========================================================================== */
(() => {
  'use strict';

  /* ---- Configuration EmailJS (clés publiques, utilisables côté navigateur) ---- */
  const EMAILJS_CONFIG = {
    publicKey: 'NuuZ272DhtMMUIw8J',
    serviceId: 'service_h8agoak',
    templateId: 'template_3z1d1cg',
  };

  const PHONE_DISPLAY = '06 18 01 05 04';
  const MIN_FILL_TIME_MS = 3000; // un robot remplit le formulaire instantanément

  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = form.querySelector('.form-status');
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn.textContent;
  const startedAt = Date.now();

  const setStatus = (message, type) => {
    status.textContent = message;
    status.className = 'form-status' + (type ? ' is-' + type : '');
  };

  /* Confirmation : remplace le formulaire par un bloc bien visible */
  const success = document.getElementById('form-success');
  const showSuccess = () => {
    if (!success) {
      setStatus('Merci, votre message a bien été envoyé. Je vous réponds dès que possible.', 'success');
      return;
    }
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    success.focus({ preventScroll: true });
  };
  const againBtn = success && success.querySelector('.form-success__again');
  if (againBtn) {
    againBtn.addEventListener('click', () => {
      success.hidden = true;
      form.hidden = false;
      setStatus('', '');
      form.elements.namedItem('name').focus();
    });
  }

  if (window.emailjs) {
    window.emailjs.init({
      publicKey: EMAILJS_CONFIG.publicKey,
      blockHeadless: true,                              // bloque les navigateurs automatisés
      limitRate: { id: 'contact-form', throttle: 10000 } // 1 envoi maximum toutes les 10 s
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('', '');

    // Anti-spam 1 : champ piège invisible pour les humains
    if (form.elements.namedItem('hp_verif') && form.elements.namedItem('hp_verif').value) {
      console.warn('Formulaire : envoi bloqué par le champ anti-spam.');
      setStatus('Votre message n’a pas pu être envoyé. Merci de me joindre au ' + PHONE_DISPLAY + '.', 'error');
      return;
    }

    // Anti-spam 2 : envoi trop rapide après l'ouverture de la page
    if (Date.now() - startedAt < MIN_FILL_TIME_MS) {
      setStatus('Merci de patienter quelques secondes avant l’envoi.', 'error');
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!window.emailjs) {
      setStatus(`Le service d’envoi est momentanément indisponible. Vous pouvez me joindre au ${PHONE_DISPLAY}.`, 'error');
      return;
    }

    const field = (name) => form.elements.namedItem(name).value.trim();
    const email = field('email');
    const params = {
      name: field('name'),
      firstname: field('firstname'),
      email,
      tel: field('tel'),
      message: field('message'),
      reply_to: email,
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours…';

    try {
      await window.emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, params);
      form.reset();
      showSuccess();
    } catch (error) {
      console.error('EmailJS :', error);
      setStatus(`Le message n’a pas pu être envoyé. Merci de réessayer ou de me joindre au ${PHONE_DISPLAY}.`, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }
  });
})();
