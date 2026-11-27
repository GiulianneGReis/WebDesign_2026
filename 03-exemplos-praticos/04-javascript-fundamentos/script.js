// Exemplo prático — Aula 08: JavaScript (exemplos dos slides + DOM)

console.log("=== 01 — Variáveis e Tipos ===");
const nome = "João";
let idade = 20;
const estudante = true;
console.log(typeof nome, typeof idade, typeof estudante);
console.log(`Olá, ${nome}! Você tem ${idade} anos.`);

console.log("=== 02 — Operadores ===");
const media = (8 + 7) / 2;
console.log("Média:", media, "| Aprovado:", media >= 7, "| 8 === '8':", 8 === "8");

console.log("=== 03 — Condicionais ===");
const nota = 8;
if (nota >= 9) console.log("Excelente");
else if (nota >= 7) console.log("Aprovado");
else console.log("Reprovado");
console.log(nota >= 7 ? "Aprovado (ternário)" : "Reprovado (ternário)");

console.log("=== 04 — Repetições ===");
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) console.log("Par:", i);
}

console.log("=== 05 — Funções ===");
function somar(a, b) { return a + b; }
const multiplicar = (a, b) => a * b;       // arrow function
console.log(somar(10, 20), multiplicar(5, 4));

console.log("=== 06 — Arrays ===");
const notas = [7, 8, 5, 9, 10];
notas.forEach((n, i) => console.log(i, n));
console.log("Aprovados:", notas.filter(n => n >= 7));

console.log("=== 07 — Objetos ===");
const aluno = {
  nome: "Carlos",
  curso: "Engenharia da Computação",
  apresentar() { console.log(`Meu nome é ${this.nome} e curso ${this.curso}.`); }
};
aluno.apresentar();

// ---------- DOM ----------
// Seleciona elementos e reage a cliques
const texto = document.querySelector("#mensagem");
document.querySelector("#botao").addEventListener("click", () => {
  texto.textContent = "Olá! O conteúdo foi alterado pelo JavaScript.";
});

document.querySelector("#tema").addEventListener("click", (e) => {
  e.target.classList.toggle("ativo");     // adiciona/remove uma classe CSS
});

document.querySelector("#calcular").addEventListener("click", () => {
  const n1 = Number(document.querySelector("#nota1").value);
  const n2 = Number(document.querySelector("#nota2").value);
  const m = (n1 + n2) / 2;
  document.querySelector("#resultado").textContent =
    `Média ${m.toFixed(1)} — ${m >= 7 ? "aprovado" : "reprovado"}`;
});

document.querySelector("#adicionar").addEventListener("click", () => {
  const campo = document.querySelector("#novoItem");
  if (!campo.value.trim()) return;
  const li = document.createElement("li");  // cria um elemento
  li.textContent = campo.value;
  document.querySelector("#lista").appendChild(li); // adiciona ao DOM
  campo.value = "";
});
