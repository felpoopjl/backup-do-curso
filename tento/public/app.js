const tentoPlayer1 = document.querySelector('.tento.player1');
const tentoPlayer2 = document.querySelector('.tento.player2');
const trucoLogo =  document.querySelector(".truco-logo");
const trucoButton = document.querySelector('button');
const logo = document.querySelector('.logo');

const creeper = new Audio('../public/assets/creeper.mp4')
const exp = new Audio('../public/assets/orb.mp4')
let pedirTruc=2
trucoButton.addEventListener('click', ()=> {
    pedirTruc+=2
    pedirTruco(pedirTruc)
})

function pedirTruco (num){
    trucoLogo.classList.add('trucar')
    tentoPlayer1.classList.add('rotate-left');
    tentoPlayer2.classList.add('rotate-right');
    creeper.play();

    if(trucoButton.innerText === "2X"){
            trucoLogo.classList.add('trucar')
    setTimeout(() => {
        trucoLogo.classList.remove('trucar')
    }, 2000);
     logo.src = "../public/assets/trucominecraft.png";
        trucoButton.innerText = num+"X"
    }

    if(trucoButton.innerText === "4X"){
         trucoLogo.classList.add('trucar')
    setTimeout(() => {
        trucoLogo.classList.remove('trucar')
    }, 2000);
                logo.src = "../public/assets/seis.png";
        trucoButton.innerText = num+"X"
    }

    if(trucoButton.innerText === "6X"){
         trucoLogo.classList.add('trucar')
    setTimeout(() => {
        trucoLogo.classList.remove('trucar')
    }, 2000);
            logo.src = "../public/assets/seis.png";

        trucoButton.innerText = num+"X"
    }
    trucoButton.classList.add('trucado')

     if(trucoButton.innerText === "10X"){
         trucoLogo.classList.add('trucar')
    setTimeout(() => {
        trucoLogo.classList.remove('trucar')
    }, 2000);
        trucoButton.innerText = num+"X";
        logo.src = "../public/assets/nove.png";
        creeper.currentTime(0);
    }
    
    if(trucoButton.innerText === "12X"){
        logo.src = "../public/assets/doze.png";
        trucoButton.innerText = num+"X"
    }
    creeper.play();
}

console.log(tentoPlayer1)
tentoPlayer1.addEventListener('click', ()=>{
    tentoPlayer1.classList.add('rotate-left');
    exp.play();
})
tentoPlayer2.addEventListener('click', ()=>{
    tentoPlayer2.classList.add('rotate-right');
    exp.play();
})