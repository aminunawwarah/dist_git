function showField(fieldIndex) {
    fieldOverlays[fieldIndex].style.opacity = 1;
    fieldOverlays[fieldIndex].style.zIndex = 1;
}

function hideField(fieldIndex) {
    fieldOverlays[fieldIndex].style.opacity = 0;
    fieldOverlays[fieldIndex].style.zIndex = -1;
}

function signIn() {
    const username = usernameField.value;
    const password = passwordField.value

    if (!username || !password) {
        const info = 'To sign in, you must provide your username and your password. The sign in process cannot continue without any of them.';
        showNotificationDialog('Can\'t Sign in', 'The sign in process cannot continue.', info);
        return;
    }

    showPleaseWait();
    fetch('signin_validation', {
        body: JSON.stringify({ username, password }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ valid }) => {
        hidePleaseWait();
        
        if (!valid) {
            const info = 'Your username or password is incorrect. Ensure you provide the correct username and password and try again. Ask the school head to register you if you have not been registered.';
            showNotificationDialog('Sign in Failed', 'Sorry, we can\'t sign you in.', info)
        } else {
            signinName.value = username;
            submitNameButton.click();
        }
    })
}

const usernameField = document.querySelector('.username-field');
const passwordField = document.querySelector('.password-field');
const signinOptions = document.querySelectorAll('.option');
const fieldOverlays = document.querySelectorAll('.fields-overlay');
const closeOverLayIcons = document.querySelectorAll('.close-overlay-icon');
const signInButton = document.querySelector('.sign-in-button');
const signinName = document.querySelector('.signin-name');
const submitNameButton = document.querySelector('.submit-signin-name');

signinOptions.forEach((option, index) => {
    option.addEventListener('click', () => {
        showField(index);
    });
});

closeOverLayIcons.forEach((icon, index) => {
    icon.addEventListener('click', () => {
        hideField(index);
    });
});

signInButton.addEventListener('click', signIn);