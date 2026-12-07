-- A linha 2 ativa as chaves estrangeiras, pois estou usando SQLite (que por padrão não ativa)
PRAGMA foreign_keys = ON;

CREATE TABLE alunos (
    id INT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE cursos (
    id INT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    carga_horaria INT NOT NULL
);

CREATE TABLE matriculas (
    id INT PRIMARY KEY,
    aluno_id INT NOT NULL,
    curso_id INT NOT NULL,
    data_matricula DATE NOT NULL,
    FOREIGN KEY (aluno_id) REFERENCES alunos(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id)
);

INSERT INTO alunos (id, nome, email) VALUES
(1, 'João Silva', 'joao@email.com'),
(2, 'Maria Souza', 'maria@email.com'),
(3, 'Pedro Santos', 'pedro@email.com'),
(4, 'Ana Costa', 'ana@email.com'),
(5, 'Lucas Lima', 'lucas@email.com');

INSERT INTO cursos (id, nome, carga_horaria) VALUES
(1, 'Desenvolvimento Web', 120),
(2, 'Banco de Dados', 80),
(3, 'Lógica de Programação', 60);

INSERT INTO matriculas (id, aluno_id, curso_id, data_matricula) VALUES
(1, 1, 1, '2026-03-01'),
(2, 1, 2, '2026-03-02'),
(3, 2, 1, '2026-03-03'),
(4, 3, 2, '2026-03-04'),
(5, 4, 3, '2026-03-05'),
(6, 5, 1, '2026-03-06');

-- Consulta 1: Listar alunos
SELECT * FROM alunos;

-- Consulta 2: Filtrar curso com WHERE
SELECT * FROM cursos WHERE nome = 'Banco de Dados';

-- Consulta 3: JOIN entre alunos e cursos
SELECT a.nome AS aluno, c.nome AS curso, m.data_matricula
FROM matriculas m
INNER JOIN alunos a ON m.aluno_id = a.id
INNER JOIN cursos c ON m.curso_id = c.id
ORDER BY a.nome;

-- Consulta 4: COUNT de matrículas por curso
SELECT c.nome AS curso, COUNT(m.id) AS total_matriculas
FROM cursos c
LEFT JOIN matriculas m ON m.curso_id = c.id
GROUP BY c.id, c.nome;

-- Atualização com UPDATE
UPDATE cursos SET carga_horaria = 90 WHERE id = 2;
SELECT * FROM cursos WHERE id = 2;
