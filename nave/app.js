const buttonA = document.querySelector("#button-a");
const buttonB = document.querySelector("#button-b");
const buttont = document.querySelector("#button-t");
const buttonn = document.querySelector("#button-n");
const buttons = document.querySelector("#button-s");
const spaceship = document.querySelector(".spaceship");
const fogo1 = document.querySelector("#fire-left");
const fogo2 = document.querySelector("#fire-right");
const pipoco = document.querySelector("#tiro");
const background = document.querySelector(".background")

buttonA.addEventListener("click", ()=>{
  spaceship.classList.add("ligar");
  background.classList.add("pipoco")
})
buttonB.addEventListener("click",()=>{
  spaceship.classList.remove("ligar");
    background.classList.remove("pipoco")
} )
buttons.addEventListener("click",()=>{
  spaceship.classList.toggle("escudo");
} )
buttonn.addEventListener("click",()=>{
  pipoco.classList.toggle("atirar");
} )
buttont.addEventListener("click",()=>{
  fogo1.classList.toggle("mov");
  fogo2.classList.toggle("mov");
} )