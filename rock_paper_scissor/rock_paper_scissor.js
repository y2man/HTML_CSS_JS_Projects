let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissor = document.querySelector(".scissor");
let computer = document.querySelector(".computer");
let player = document.querySelector(".player");
let playerScore = document.querySelector(".playerScore");
let computerScore = document.querySelector(".computerScore");
let result = document.querySelector(".result");
let playerScoreCounter =0,computerScoreCounter=0;
function randomFunction(){
    let random = Math.ceil(Math.random()*3);

if(random ==1){
 computer.textContent = " Rock ";
}
else if ( random == 2){
    computer.textContent = " Paper ";

}
else {
    computer.textContent = " Scissor ";
}

}

// for Rock

rock.addEventListener("click",(e)=>{

player.textContent = " Rock ";

randomFunction();

if(computer.textContent == " Rock "){
result.textContent = " It's a Tie!";
}
else if (computer.textContent== " Paper "){
    result.textContent = " You Lost!";
    computerScoreCounter++;
}
else if (computer.textContent == " Scissor "){
    result.textContent = " you Won!";
    playerScoreCounter++;
}

playerScore.textContent = playerScoreCounter;
computerScore.textContent = computerScoreCounter;
})

// for Paper

paper.addEventListener("click",(e)=>{

player.textContent = " Paper ";

randomFunction();

if(computer.textContent == " Paper "){
result.textContent = " It's a Tie!";
}
else if (computer.textContent == " Scissor "){
    result.textContent = " You Lost!";
    computerScoreCounter++;
}
else if (computer.textContent == " Rock "){
    result.textContent = " you Won!";
    playerScoreCounter++;
}

playerScore.textContent = playerScoreCounter;
computerScore.textContent = computerScoreCounter;
})

// for Scissor

scissor.addEventListener("click",(e)=>{

player.textContent = " Scissor ";

randomFunction();

if(computer.textContent == " Scissor  "){
result.textContent = " It's a Tie!";
}
else if (computer.textContent == " Rock "){
    result.textContent = " You Lost!";
    computerScoreCounter++;
}
else if (computer.textContent == " Paper "){
    result.textContent = " you Won!";
    playerScoreCounter++;
}

playerScore.textContent = playerScoreCounter;
computerScore.textContent = computerScoreCounter;
})

