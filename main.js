const Pessoa = require('./pessoas/Pessoa');
const Aluno = require('./pessoas/Aluno');
const Professor = require('./pessoas/Professor');

console.log("---------- TESTE DO SISTEMA ----------------\n");

console.log("----------------------------------------------");
console.log("Cadastro Pessoa");
const p1 = new Pessoa();
let resposta = p1.setNome("Ana Souza");
if (resposta) {
  console.log("Nome da Pessoa OK:", p1.getNome());
} else {
  console.log("Nome inválido");
}

resposta = p1.setEmail("ana@email.com");
if (resposta) {
  console.log("E-mail da Pessoa OK:", p1.getEmail());
} else {
  console.log("E-mail inválido");
}


console.log("----------------------------------------------");
console.log("\n Cadastro Aluno");
const a1 = new Aluno();
a1.setNome("Carlos Silva");
a1.setEmail("carlos.aluno@com");

resposta = a1.setMatricula("2026001");
if (resposta) {
  console.log("Matrícula do Aluno OK:", a1.getMatricula());
} else {
  console.log("Matrícula inválida");
}

console.log(`Aluno -> Nome: ${a1.getNome()}, E-mail: ${a1.getEmail()}, Matrícula: ${a1.getMatricula()}`);

console.log("----------------------------------------------");
console.log("\n Cadastro Professor ");
const prof1 = new Professor();
prof1.setNome("Roberto Carlos");
prof1.setDisciplina("Programação Web");

resposta = prof1.setEmail("roberto@ifb.edu.br");
if (resposta) {
  console.log("E-mail do Professor (.edu.br) aceito com sucesso!");
} else {
  console.log("E-mail do professor inválido");
}

console.log(`Professor -> Nome: ${prof1.getNome()}, Disciplina: ${prof1.getDisciplina()}, E-mail: ${prof1.getEmail()}`);


console.log("----------------------------------------------");
console.log("\n------------ FIM ---------------------------");
