let start = document.getElementById("start");
let stopp = document.getElementById("stop");
let reset = document.getElementById("reset");
let display = document.getElementById("display");
let hour=0,minute=0,second=0,mSecond=0;
let id;



function caller(){
    if(mSecond==1000){
        mSecond=0;
        second++;
    }
    if(second==60){
        second=0;
        minute++;
    }
    if(minute==60){
        minute=0;
        hour++;
    }

    // hour = hour<10 ? "0"+ hour : hour;
    // minute = minute<10 ? "0"+ minute : minute;
    // second = second<10 ? "0"+ second : second;

     mSecond++;
    display.textContent= `${hour} : ${minute} : ${second} : ${mSecond}`;
}
  start.onclick = function(){

   
id =    setInterval(caller, 10);
}
stopp.onclick = function(){

clearInterval(id);
}
reset.onclick= function(){

clearInterval(id);
id = null;
display.textContent = `00 : 00 : 00 : 00`;
}




