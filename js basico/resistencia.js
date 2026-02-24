function calculaResistencia (r1, r2 ,r3){
    let Rt = ((r1*r2)/(r1+r2))+r3
    return "a resistencia total é " + Rt
}
console.log(calculaResistencia(4,2,3))