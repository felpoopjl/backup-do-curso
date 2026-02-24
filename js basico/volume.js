function volumeCilindro (r, h){
    const pi = 3.14
    let volume = pi*(r*r)*h
    return "o volume do cilindro é " + volume
}
console.log(volumeCilindro(3,6))