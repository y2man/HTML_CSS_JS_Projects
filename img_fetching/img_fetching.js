let imgs = document.querySelector(".imgs");
let input = document.querySelector(".input");
let button = document.querySelector(".fetcher");


 button.addEventListener("click",()=>{

    try{
            let names = input.value.toLowerCase();
fetch(`https://pokeapi.co/api/v2/pokemon/${names}`)
.then(Response=>Response.json())
.then(value=>{imgs.src= value.sprites.front_default;imgs.style.display = "block";});



}
catch(error){
console.log(error);
}

})



















