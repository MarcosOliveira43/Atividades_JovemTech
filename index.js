const alunos = [
  {
    nome: "João",
    nota1: 8,
    nota2: 9,
  },
  {
    nome: "Maria",
    nota1: 7,
    nota2: 8,
  },
  {
    nome: "Pedro",
    nota1: 5,
    nota2: 6,
  },
];

// Função para calcular a média das notas
function calcularMedia(nota1, nota2) {
  return (nota1 + nota2) / 2;
}

// Função para verificar a situação do aluno
function verificarSituacao(media) {
  if (media >= 7) {
    return "Aprovado";
  } else {
    return "Reprovado";
  }
}

// Percorrer os alunos
alunos.forEach(function (aluno) {
  //Validar as notas
  if (
    typeof aluno.nota1 !== "number" ||
    typeof aluno.nota2 !== "number" ||
    !Number.isFinite(aluno.nota1) ||
    !Number.isFinite(aluno.nota2) ||
    aluno.nota1 < 0 ||
    aluno.nota1 > 10 ||
    aluno.nota2 < 0 ||
    aluno.nota2 > 10
  ) {
    console.log("Notas inválidas para: " + aluno.nome);
    return;
  }

  const media = calcularMedia(aluno.nota1, aluno.nota2);
  const situacao = verificarSituacao(media);

  console.log("----------------------");
  console.log("Aluno: " + aluno.nome);
  console.log("Nota 1: " + aluno.nota1);
  console.log("Nota 2: " + aluno.nota2);
  console.log("Média: " + media);
  console.log("Situação: " + situacao);
});
