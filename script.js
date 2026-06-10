const showPass = document.querySelector('#showPass');
const passLen = document.querySelector('#passLen');
const generatePass = document.querySelector('#generatePass');

function passWordGen() {
    let passL = Number(passLen.value)
    if (passLen.value < 4) {
        alert('please select minimum 4 lengths of password');
        passLen.value = '';
        return;
    }
    if (passLen.value > 10) {
        alert('please select under 10 lengths of password');
        passLen.value = '';
        return;
    }
    let showP = '';
    let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+'
    for (let i = 0; i < passL; i++) {
        let ranInd = Math.floor(Math.random() * chars.length);
        showP += chars[ranInd]
    }
    showPass.value = showP;
    passLen.value = '';
}

generatePass.addEventListener('click', passWordGen);
