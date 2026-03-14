
// Disciplina: Aplicações Moveis 
// Atividade: Exercícios TypeScript
// Aluno: Daniel Romagnoli

// EXERCÍCIO 1
function calcularIMC(peso: number, altura: number): number {
  return peso / (altura * altura);
}

// EXERCÍCIO 2
function formatarNome(nome: string, sobrenome?: string): string {
  if (sobrenome) {
    return `${nome} ${sobrenome}`;
  }
  return nome;
}

// EXERCÍCIO 3
function verificarMaioridade(idade: number): boolean {
  return idade >= 18;
}

// EXERCÍCIO 4
interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao?: string;
}

function formatarProduto(produto: Produto): string {
  return `${produto.nome} - R$ ${produto.preco}`;
}

// EXERCÍCIO 5
function filtrarPares(numeros: number[]): number[] {
  return numeros.filter(num => num % 2 === 0);
}

// EXERCÍCIO 6
type UnidadeTemperatura = "celsius" | "fahrenheit";

function converterTemperatura(
  valor: number,
  unidade: UnidadeTemperatura
): number {

  if (unidade === "celsius") {
    return (valor * 9/5) + 32;
  }

  return (valor - 32) * 5/9;
}

// EXERCÍCIO 7
function contarOcorrencias<T>(array: T[], elemento: T): number {

  let contador = 0;
  for (const item of array) {
    if (item === elemento) {
      contador++;
    }
  }

  return contador;
}

// EXERCÍCIO 8
interface Aluno {
  nome: string;
  matricula: string;
  notas: number[];
}

function calcularMedia(aluno: Aluno): number {

  const soma = aluno.notas.reduce((acc, nota) => acc + nota, 0);

  return soma / aluno.notas.length;
}

// EXERCÍCIO 9
type ApiResponse<T> = {
  sucesso: boolean;
  dados: T | null;
  erro: string | null;
};

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

function buscarUsuarios(): ApiResponse<Usuario[]> {

  return {
    sucesso: true,
    dados: [
      { id: 1, nome: "Ana", email: "ana@email.com" },
      { id: 2, nome: "Carlos", email: "carlos@email.com" }
    ],
    erro: null
  };
}

// EXERCÍCIO 10
interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

interface ListaTarefasProps {
  tarefas: Tarefa[];
  onToggle: (id: number) => void;
}


// =====================
// TESTES
// =====================

console.log("EXERCÍCIO 1:", calcularIMC(70, 1.75));

console.log("EXERCÍCIO 2:", formatarNome("Daniel", "Romagnoli"));

console.log("EXERCÍCIO 3:", verificarMaioridade(20));

console.log("EXERCÍCIO 4:", formatarProduto({
 id: 1,
 nome: "Notebook",
 preco: 3500
}));

console.log("EXERCÍCIO 5:", filtrarPares([1,2,3,4,5,6]));

console.log("EXERCÍCIO 6:", converterTemperatura(30,"celsius"));

console.log("EXERCÍCIO 7:", contarOcorrencias([1,2,2,3,2],2));

console.log("EXERCÍCIO 8:", calcularMedia({
 nome: "João",
 matricula: "123",
 notas: [8,7,9]
}));

console.log("EXERCÍCIO 9:", buscarUsuarios());
