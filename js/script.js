const subscribeForm = document.getElementById('subscribe-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');

const signupCard = document.querySelector('.signup-card');
const successScreen = document.getElementById('success-screen');
const successTitle = document.getElementById('success-title');
const successEmail = document.querySelector('.success-message__email');
const dismissBtn = document.getElementById('dismiss-btn');

const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailValue = emailInput.value.trim();

    if (!isValidEmail(emailValue)) {
        emailInput.classList.add('form__input--error');
        emailInput.setAttribute('aria-invalid', 'true');
        emailError.textContent = 'Valid email required';
    } else {
        emailInput.classList.remove('form__input--error');
        emailInput.setAttribute('aria-invalid', 'false');
        emailError.textContent = '';

        successEmail.textContent = emailValue;

        signupCard.classList.add('is-hidden');
        successScreen.classList.remove('is-hidden');

        if (successTitle) {
            successTitle.focus();
        }
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('form__input--error')) {
        emailInput.classList.remove('form__input--error');
        emailInput.setAttribute('aria-invalid', 'false');
        emailError.textContent = '';
    }
});

dismissBtn.addEventListener('click', () => {
    subscribeForm.reset();
    successScreen.classList.add('is-hidden');
    signupCard.classList.remove('is-hidden');

    emailInput.focus();
});
