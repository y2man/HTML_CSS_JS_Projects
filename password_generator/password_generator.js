let button = document.getElementById("but");
let display = document.getElementById("display");

let number = [0,1,2,3,4,5,6,7,8,9];
let smallLetter = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
let capitalLetter = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];

let collecor = [...number, ...smallLetter, ...capitalLetter];
let sumLength = collecor.length;

button.onclick = function () {
    let finel = [];

    for (let i = 0; i < 10; i++) {
        let random = Math.floor(Math.random() * sumLength);
        finel[i] = collecor[random];
    }

    display.textContent = finel.join("");
}
