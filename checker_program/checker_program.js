let  checker = document.getElementById("checker");
let display = document.getElementById("display");
let visa = document.getElementById("visa");
let crypto = document.getElementById("crypto");
let paypal = document.getElementById("paypal");
let master_card = document.getElementById("master_card");
let button = document.getElementById("but");

button.onclick = function(){
    if(checker.checked){
    display.textContent = " you choices are : ";
if(visa.checked ){

     display.textContent+= " visa " ;
}
if(paypal.checked ){

     display.textContent+= " paypal " ;
}
if(crypto.checked ){

     display.textContent+= " crypto " ;
}
if(master_card.checked ){

     display.textContent+= " master_card " ;
}
}
else{
display.textContent = " plase subscribe before choose!";
console.log(" plase subscribe before choose!");
}

}




