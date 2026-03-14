// EXERCÍCIO 1
function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}
// EXERCÍCIO 2
function formatarNome(nome, sobrenome) {
    if (sobrenome) {
        return "".concat(nome, " ").concat(sobrenome);
    }
    return nome;
}
// EXERCÍCIO 3
function verificarMaioridade(idade) {
    return idade >= 18;
}
function formatarProduto(produto) {
    return "".concat(produto.nome, " - R$ ").concat(produto.preco);
}
// EXERCÍCIO 5
function filtrarPares(numeros) {
    return numeros.filter(function (num) { return num % 2 === 0; });
}
function converterTemperatura(valor, unidade) {
    if (unidade === "celsius") {
        return (valor * 9 / 5) + 32;
    }
    return (valor - 32) * 5 / 9;
}
// EXERCÍCIO 7
function contarOcorrencias(array, elemento) {
    var contador = 0;
    for (var _i = 0, array_1 = array; _i < array_1.length; _i++) {
        var item = array_1[_i];
        if (item === elemento) {
            contador++;
        }
    }
    return contador;
}
function calcularMedia(aluno) {
    var soma = aluno.notas.reduce(function (acc, nota) { return acc + nota; }, 0);
    return soma / aluno.notas.length;
}
function buscarUsuarios() {
    return {
        sucesso: true,
        dados: [
            { id: 1, nome: "Ana", email: "ana@email.com" },
            { id: 2, nome: "Carlos", email: "carlos@email.com" }
        ],
        erro: null
    };
}
console.log("EXERCÍCIO 1:", calcularIMC(70, 1.75));
console.log("EXERCÍCIO 2:", formatarNome("Daniel", "Romagnoli"));
console.log("EXERCÍCIO 3:", verificarMaioridade(20));
console.log("EXERCÍCIO 4:", formatarProduto({
    id: 1,
    nome: "Notebook",
    preco: 3500
}));
console.log("EXERCÍCIO 5:", filtrarPares([1, 2, 3, 4, 5, 6]));
console.log("EXERCÍCIO 6:", converterTemperatura(30, "celsius"));
console.log("EXERCÍCIO 7:", contarOcorrencias([1, 2, 2, 3, 2], 2));
console.log("EXERCÍCIO 8:", calcularMedia({
    nome: "João",
    matricula: "123",
    notas: [8, 7, 9]
}));
console.log("EXERCÍCIO 9:", buscarUsuarios());
