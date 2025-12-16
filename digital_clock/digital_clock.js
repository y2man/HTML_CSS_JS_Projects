    let display = document.getElementById("display");


function clock(){

let date = new Date();

let hour = date.getHours();
let minute = date.getMinutes();
let second = date.getSeconds();

hour = hour <10? "0" + hour : hour;
minute = minute <10? "0" + minute : minute;
second = second <10? "0" + second : second;
let meridian = "AM";

if(hour>12){
    meridian = "PM";
}
else{
meridian = "AM";
}

display.textContent = ` ${hour} :  ${minute} : ${second}  ${meridian}`;
}




setInterval(clock,1000);


