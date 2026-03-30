const passwords = document.querySelectorAll('.password input');
const showPassword = document.querySelector('.showPassword input[type="checkbox"]');
const lower = 'abcdefghijklmnopqrstuvwxyz';
let copyPassword = document.querySelector('.copy-password');


passwords.forEach((password, index) => {

    password.addEventListener('input', () => {
        if (password.value.length === 1) {
            if (index < passwords.length - 1) {
                passwords[index + 1].focus();
            }
        }
    });

    password.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && password.value === '') {
            if (index > 0) {
                passwords[index - 1].focus();
            }
        }
    });

});

const handleChange = () => {
    passwords.forEach(password => {
        if (password.type === 'password') {
            password.type = 'text';
        } else {
            password.type = 'password';
        }
    });
}

const validatePassword = () => {
    let isEmpty = true;
    passwords.forEach(password => {
        if (password.value.trim() === '') {
            isEmpty = false;
        }
    });
    if (!isEmpty) {
        alert('Mot de passe trop faible');
        return;
    } else {

        const list = document.querySelector('.lists');

        const error = [];
        const errorMode = []

        let passwordChecked = document.querySelector('.inputOne').value + document.querySelector('.inputTwo').value + document.querySelector('.inputThree').value + document.querySelector('.inputFour').value + document.querySelector('.inputFive').value + document.querySelector('.inputSix').value + document.querySelector('.inputSeven').value + document.querySelector('.inputHeight').value;
        console.log(passwordChecked);


        if (!/[a-zA-Z]/.test(passwordChecked)) {
            error.push('Au moins une lettre (a - z)');
        } else {
            errorMode.push('Au moins une lettre (a - z)');
        }

        if (!/\d/.test(passwordChecked)) {
            error.push('Au moins un nombre (0 - 9)');
        } else {
            errorMode.push('Au moins un nombre (0 - 9)');
        }

        if (!/[@'#*-+?`]/.test(passwordChecked)) {
            error.push('Au moins un charactere spéciaux (@ # ? ~)');
        } else {
            errorMode.push('Au moins un charactere spéciaux (@ # ? ~)');
        }

        list.innerHTML = '';

        errorMode.forEach(errM => {
            const li = document.createElement('li');
            li.textContent = errM;
            li.classList.add('bon');

            list.appendChild(li);
        });

        error.forEach(err => {
            const li = document.createElement('li');
            li.textContent = err;
            li.classList.add('erreur');

            list.appendChild(li);
        });

        copyPassword.value = passwordChecked;

    }

}

const copy = () => {
    if (copyPassword.value.trim() !== '') {
        copyPassword.select()
        document.execCommand('copy');
        setTimeout(() => {
            alert('Code copié avec success');
        }, 500);
    }
}