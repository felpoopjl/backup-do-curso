function mediaAluno (a,b,c,d){
   let notaBimestre1 = a+b
   let notaBimestre2 = c+d
   let notaSemestral= (notaBimestre1+notaBimestre2)/2
   return "a nota semestral é "+Math.trunc(notaSemestral)
}
console.log(mediaAluno(2,4,8,12))