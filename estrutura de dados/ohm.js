let userV, userR, userI;

function CalcularLeiDeOhm (v,r,i){
    if(v == null){
        return "a tensao do circuito é: " + calculaTensao(r, i)
    }
    if(r == null){
        return "a resistencia do circuito é: " + calculaResistecia(i,v)
    }
    if(i == null){
        return "a corrente do circuito é: " + calculaCorrente(v,r)
    }
}
function calculaTensao(r,i){
    return i*r;
}
function calculaCorrente(v,r){
    return v/r;
}
function calculaResistecia(i,v){
    return v/i;
}

console.log("a tensao é:", +calculaTensao(25,50));
console.log("a corrente é:", +calculaCorrente(15,30));
console.log("a resistencia é:", +calculaResistecia(40,80));