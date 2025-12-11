function searchUser() {
    const username = viewUsernameField.value;

    if (!username) {
        showNotificationDialog('Name Missing', 'The username is missing.');
        return;
    }

    showPleaseWait();
    fetch('search_user', {
        body: JSON.stringify({ username }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json'}
    }).then(res => res.json()).then(({ found, info }) => {
        hidePleaseWait();

        if (!found) {
            showNotificationDialog('Not Found', `The user with the name, ${username}, is not found.`);
            document.querySelector('.user-information-box').style.display = 'none';
        } else {
            viewInformation(info)
        }
    })
}

function viewInformation(info) {
    const aboutUserBox = document.querySelector('.about-user');

    document.querySelector('.user-information-box').style.display = 'block';
    aboutUserBox.innerHTML = `
        <p class="description-text">Username: <span class="username-info">${info.username}</span></p>
        <p class="description-text">Password: ${info.password}</p>
        <p class="description-text">Phone: ${info.phone}</p>
        <p class="description-text">Address: ${info.address}</p> `;

    if (info.staffClass) {
        aboutUserBox.innerHTML += `<p class="description-text">Staff class: ${info.staffClass}`;
    }
}

const viewUsernameField = document.getElementById('view-username-field');
const viewUserInformationButton = document.querySelector('.view-user-information-button');

viewUserInformationButton.addEventListener('click', searchUser);