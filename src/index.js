const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})
rl.question('Digite seu nome ', (nome) => {
rl.question('Digite a primeira nota ', (nota1) => {
    rl.question('Digite a segunda nota ', (nota2) => {
        rl.question('Digite a terceira nota ', (nota3) => {

 let n1 = parseFloat(nota1)
  let n2 = parseFloat(nota2)
   let n3 = parseFloat(nota3)

   if(isNaN(n1) || isNaN(n2) || isNaN(n3)){
    console.log('Erro: digite um número valido');
   }else{
    let media = (n1 + n2 + n3)/ 3
    let medeiaFormatada = media.toFixed(2)
    if(medeiaFormatada >= 7){
        console.log(`Aluno ${nome} aprovado média ${medeiaFormatada}`)

    }else{
        console.log(`Aluno ${nome} reprovado ${medeiaFormatada}`)
    }
    
    

    rl.close()

}




   
        })
    })
})
})
