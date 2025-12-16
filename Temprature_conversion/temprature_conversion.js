let button = document.getElementById("but");

let display = document.getElementById("display");
let result =0.0;

button.onclick = function(){
    let ctof = document.getElementById("CtoF");
    let ftoc = document.getElementById("FtoC");
    let input = document.getElementById("input").value;

    if(ctof.checked){
result = (((9/5)*(input))+32).toFixed(2);
display.innerHTML = result +"<sup>o</sup>F" ;

    }
    else if(ftoc.checked){
        result = ((5/9)*(input-32)).toFixed(2);
display.innerHTML =  result   +"<sup>o</sup>C";

    }
}