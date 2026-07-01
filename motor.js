const meuArray = [];

function cadastrarPeca(novaPeca) {
    if (!novaPeca.nome) {
        console.log("Para cadastro, deve haver um nome!")
        return
    }

    if (!novaPeca.preco) {
        console.log("Para cadastro, deve haver um preço!")
        return
    }
    meuArray.push(novaPeca);
    console.log("item cadastrado", novaPeca)
}

const peca1 = { 
    nome: "chiclete" 
};

// Teste 2: Objeto Certo
const peca2 = { 
    nome: "Bala", 
    preco: 45.00 
};


cadastrarPeca(peca1)
cadastrarPeca(peca2)

console.log("-- ESTADO FINAL DO ARRAY --");
console.log(listaPecas);