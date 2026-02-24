function binario (numero){
    let valor = numero
    let binario = ""

    while(valor !==0){
        
        if(valor % 2 === 0){
            binario = "0" +binario;
        }
        else{
            binario = "1" + binario;
        }
        valor = Math.trunc (valor /2);
    }
    return binario
}
console.log("o binario do " +324 + " é " +binario(324))
