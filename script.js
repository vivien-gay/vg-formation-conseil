// Le formulaire transmet les demandes via FormSubmit.
// La première soumission déclenche une demande d’activation à valider par le propriétaire.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/vivien-gay@laposte.net";
document.getElementById('year').textContent = new Date().getFullYear();
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => { const opened = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(opened)); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); }));
document.getElementById('contact-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const help = document.getElementById('form-help');
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  help.textContent = 'Envoi de votre demande…';
  try {
    const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
    const result = await response.json();
    if (!response.ok || result.success === 'false' || result.success === false) throw new Error('Envoi impossible');
    help.textContent = 'Merci. Votre demande a bien été transmise. Vous serez recontacté(e) à l’adresse indiquée.';
    form.reset();
  } catch (error) {
    help.textContent = 'L’envoi n’a pas abouti. Merci de réessayer ultérieurement.';
  } finally {
    button.disabled = false;
  }
});
