let button = document.getElementById("but");
let dice1 =  document.getElementById("dice1");
let dice2 =  document.getElementById("dice2");
let dice3 =  document.getElementById("dice3");
let dice4 =  document.getElementById("dice4");
let dice5 =  document.getElementById("dice5");
let dice6 =  document.getElementById("dice6");
let history =  document.getElementById("history");
let imgs = document.getElementsByTagName("img");
let display = document.getElementById("display");

let dices = [];
let counter = -1;




button.onclick = function(){
    dice1.style.display = "none";
dice2.style.display = "none";
dice3.style.display = "none";
dice4.style.display = "none";
dice5.style.display = "none";
dice6.style.display = "none";
counter++;
let random= Math.ceil(Math.random()*6);
dices[counter]= random;


switch(random){
    case 1:
        dice1.style.display= "block";
        
        break;
    case 2:
        dice2.style.display= "block";
        break;
    case 3:
        dice3.style.display= "block";
        break;
    case 4:
        dice4.style.display= "block";
        break;    
    case 5:
        dice5.style.display= "block";
        break;
    case 6:
        dice6.style.display= "block";
        break;
    
        
}

history.textContent += random + " , ";

display.textContent = counter+1;

}