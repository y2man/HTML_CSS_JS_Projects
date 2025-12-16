let decrease = document.getElementById("decrease");
let reset = document.getElementById("reset");
let increase = document.getElementById("increase");
let display = document.getElementById("display");

let counter=0;


decrease.onclick= function(){

    counter-=1;
    display.textContent =counter;
}
reset.onclick= function(){

    counter=0;
    display.textContent =counter;
}
increase.onclick= function(){

    counter+=1;
    display.textContent =counter;
}
console.log(display.textContent)