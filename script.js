// Envoi AJAX du formulaire de contact via FormSubmit.
// La première demande doit être confirmée par le propriétaire dans l'e-mail d'activation.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/vivien-gay@laposte.net";

document.getElementById('year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', async event => {
  event.preventDefault();

  const form = event.currentTarget;
  const help = document.getElementById('form-help');
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  help.textContent = 'Envoi de votre demande…';

  try {
    // FormSubmit documente l'envoi AJAX avec un corps JSON.
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error('Réponse du service de formulaire illisible.');
    }

    if (!response.ok || (result.success !== true && result.success !== 'true')) {
      throw new Error(result.message || 'Le service de formulaire a refusé la demande.');
    }

    help.textContent = 'Votre demande a été transmise au service de contact. Merci pour votre message.';
    form.reset();
  } catch (error) {
    console.error('Erreur formulaire de contact :', error);
    help.textContent = 'L’envoi n’a pas pu être confirmé. Merci de réessayer ou de nous contacter ultérieurement.';
  } finally {
    button.disabled = false;
  }
});
