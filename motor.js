
// Fase 1: O Banco de Dados em Memória

const bancoDeDadosPeças = [];


// Fase 2 e 3: A Inspeção e o Crachá

function cadastrarPeca(novaPeca) {
    // Se NÃO existir novaPeca.nome ou se o nome for vazio
    if (!novaPeca.nome || novaPeca.nome === "") {
        console.log("Erro: Nome obrigatório!");
        return; 
    }

    // Se NÃO existir novaPeca.preco ou se o preço for indefinido
    if (!novaPeca.preco || novaPeca.preco === undefined) {
        console.log("Erro: Preço obrigatório!");
        return; 
    }

    // Fase 3: ID dinâmico e inserindo no Array
    novaPeca.id = bancoDeDadosPeças.length + 1;
    bancoDeDadosPeças.push(novaPeca);
    
    console.log(`Sucesso: Peça "${novaPeca.nome}" cadastrada com o ID ${novaPeca.id}!`);
}

// Fase 4: O Teste de Fogo 

const listaParaTestar = [
    { nome: "Coxinha", preco: 25.00 },
    { preco: 12.00 }, 
    { nome: "Bolinha de queijo", preco: 34.00 },
    { nome: "Pão de queijo" }, 
    { nome: "Pizza 8 sabores", preco: 85.00 }, 
    { nome: "Sonho", preco: 5.60 }  
];

console.log("--- INICIANDO TESTES DO MOTOR LÓGICO --- \n");

// Usando o forEach!
listaParaTestar.forEach(item => {
    cadastrarPeca(item);
});

// Imprime o array
console.log("\n--- ESTADO FINAL DO BANCO DE DADOS (MEMÓRIA) ---");
console.log(bancoDeDadosPeças);
