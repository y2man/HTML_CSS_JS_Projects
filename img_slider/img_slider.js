let back = document.querySelector(".back");
let forward = document.querySelector(".forward");
let imgs = document.getElementsByTagName("img");
let car1 = document.querySelector(".car1");
let car2 = document.querySelector(".car2");
let car3 = document.querySelector(".car3");
let car4 = document.querySelector(".car4");
let car5 = document.querySelector(".car5");
let car6 = document.querySelector(".car6");
let car7 = document.querySelector(".car7");
let car8 = document.querySelector(".car8");
let car9 = document.querySelector(".car9");

let counter =0;

function conditions(){
if(counter<=0 ){
    for (let img of imgs) {
  img.style.display = "none";
}

car1.style.display = "block";
counter=0;

}
else if(counter==1){
for (let img of imgs) {
  img.style.display = "none";
}

    car2.style.display = "block";
}
else if(counter==2){
for (let img of imgs) {
  img.style.display = "none";
}

    car3.style.display = "block";
}
else if(counter==3){
for (let img of imgs) {
  img.style.display = "none";
}

    car4.style.display = "block";
}
else if(counter==4){
for (let img of imgs) {
  img.style.display = "none";
}

    car5.style.display = "block";
}
else if(counter==5){
for (let img of imgs) {
  img.style.display = "none";
}

    car6.style.display = "block";
}
else if(counter==6){
for (let img of imgs) {
  img.style.display = "none";
}

    car7.style.display = "block";
}
else if(counter==7){
for (let img of imgs) {
  img.style.display = "none";
}

    car8.style.display = "block";
}

else if(counter>=8){
for (let img of imgs) {
  img.style.display = "none";
}
    car9.style.display = "block";
    counter=8;

    
}
}
back.addEventListener("click",(e)=>{
counter--;
conditions();


})

forward.addEventListener("click",()=>{
    counter++;
    conditions();
})




