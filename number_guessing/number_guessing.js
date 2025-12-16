let guess = window.prompt("please enter your guess number between 1-100 ");
let random = Math.ceil(Math.random()*100);
let guess_value = Number(guess);
if(random >guess_value){
    window.alert(guess_value + " is Too low! please try again. the random number is " + random);
}
else if(random==guess_value){
    window.alert(guess_value + " is  the right guess congrats you win!");
}
else{
    window.alert(guess_value + " is Too hight! please try again. the random number is " + random);
}