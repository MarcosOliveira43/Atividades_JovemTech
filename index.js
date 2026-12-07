"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Aluno {
    nome;
    curso;
    notas = [];
    constructor(nome, curso, notas) {
        this.nome = nome;
        this.curso = curso;
        this.definirNotas(notas);
    }
    definirNotas(novasNotas) {
        if (novasNotas.length === 0) {
            console.log("Erro: A lista de notas não pode ser vazia para " + this.nome);
            return;
        }
        for (let i = 0; i < novasNotas.length; i++) {
            const nota = novasNotas[i];
            if (typeof nota !== "number" ||
                !Number.isFinite(nota) ||
                nota < 0 ||
                nota > 10) {
                console.log("Nota inválida para: " + this.nome);
                return;
            }
        }
        this.notas = novasNotas;
    }
    calcularMedia() {
        if (this.notas.length === 0) {
            return 0;
        }
        let soma = 0;
        this.notas.forEach(function (nota) {
            soma = soma + nota;
        });
        return soma / this.notas.length;
    }
    verificarSituacao() {
        const media = this.calcularMedia();
        if (media >= 7) {
            return "Aprovado";
        }
        else {
            return "Reprovado";
        }
    }
    exibirResultado() {
        const media = this.calcularMedia();
        const situacao = this.verificarSituacao();
        console.log("----------------------");
        console.log("Aluno: " + this.nome);
        console.log("Curso: " + this.curso);
        console.log("Média: " + media);
        console.log("Situação: " + situacao);
    }
}
const aluno1 = new Aluno("João", "Desenvolvimento de Sistemas", [8, 9]);
const aluno2 = new Aluno("Pedro", "Análise de Dados", [5, 6]);
// Testando a proteção da validação:
aluno2.definirNotas([15, 8]);
aluno1.exibirResultado();
aluno2.exibirResultado();
//# sourceMappingURL=index.js.map