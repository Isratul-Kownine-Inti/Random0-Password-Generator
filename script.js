const passwordBox = document.getElementById('password');
const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTWXYZ";
const lowerCase = "abcdefghijklmnopqrstwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()+><=~+_";
const allCharacters = upperCase+lowerCase+number+symbol;


const generatePassword = () =>{
    let password= "";
    password+=upperCase[Math.floor(Math.random() * upperCase.length)];
    password+=lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password+=number[Math.floor(Math.random() * number.length)];
    password+=symbol[Math.floor(Math.random() * symbol.length)];

    while(length > password.length)
    {
        password+=allCharacters[Math.floor(Math.random() * allCharacters.length)];

    } 
    passwordBox.value = password;
}

const copyPassword = () =>{
    passwordBox.select();
    document.execCommand("copy");
}