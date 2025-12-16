let display= document.querySelector(".display");



function numbers(symblolValues){

    display.value += symblolValues;

}
function oneClear(){
    display.value= display.value.slice(0,-1);
}
function fullClear(){
    display.value = "";
}
function calculator(){

    display.value = eval(display.value);

}



