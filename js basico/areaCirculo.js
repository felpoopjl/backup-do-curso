function areaDoCirculo(r){
    const pi =3.14;
    let area = Math.floor(pi*(r*r));
    let perimetro = Math.floor(2*(pi*r));
    return "a area do circulo é " + area + " e o perimetro é " + perimetro;
}
console.log(areaDoCirculo(5))