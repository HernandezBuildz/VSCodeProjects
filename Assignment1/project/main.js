// helpers
const setFirstNameError = (msg = '') => {
  const el = document.getElementById('firstNameError');
  if (el) el.textContent = msg;
};

const validateFirstName = () => {
  const input = document.getElementById('firstName');
  const v = (input?.value || '').trim();
  if (v.length < 3) { setFirstNameError('First name must be at least 3 characters.'); return false; }
  setFirstNameError(''); 
  return true;
};

// wire up once DOM is ready (defer also ensures this, but this is safe everywhere)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('subscribeForm');
  const first = document.getElementById('firstName');

  if (first) first.addEventListener('blur', validateFirstName);

  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateFirstName()) return;  // stop if invalid

    // success path
    const data = {
      firstName: first.value.trim(),
      lastName: document.getElementById('lastName')?.value.trim() || '',
      email: document.getElementById('email')?.value.trim() || '',
      package: document.getElementById('package')?.value || ''
    };
    console.log('OK:', data);
    // TODO: fetch(...) or show success message
  });
});
