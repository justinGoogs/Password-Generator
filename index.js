const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordOneEl = document.getElementById("password-One")
let passwordTwoEl = document.getElementById("password-Two")
let passwordEl = document.getElementById("genPassword")


function generatePassword(length) {
    let randomPassword = "" ;
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        randomPassword += characters[randomIndex];
    }
    return randomPassword; // ✅ return the string
}

passwordEl.addEventListener('click', () => {
    let pw1 = generatePassword(15);
    let pw2 = generatePassword(15);

    // Make sure they are not the same
    while (pw1 === pw2) {
        pw2 = generatePassword(15);
    }

    // ✅ assign generated strings to DOM elements
    passwordOneEl.textContent = pw1;
    passwordTwoEl.textContent = pw2;

});