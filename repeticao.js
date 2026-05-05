const prompt = require('prompt-sync')();

const nomes = []

let nome = ""

while(nome !== "sair"){  //escopo local
    nome = prompt("Digite um nome (ou sair para encerrar)")
    if(nome !== "sair"){
        nomes.push(nome)
    }
}
console.log(nomes) // escopo global