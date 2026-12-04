1. Array de objetos com os dados dos estudantes
const estudantes = [
    {
        nome: "Maria",
        nota1: 9.0
        nota2: 10.0
    },
    {
        nome: "Isaque",
        nota1: 7.0
        nota2: 5.0
    },
    {
        nome: "Sophia",
        nota1: 8.0
        nota2: 6.0

    }
];
// 2. Função para calcular a média
function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

// 3. Percorrer os estudantes
estudantes.forEach(function(estudante) {
// 4. Validar as notas
if (
    typeof estudante.nota1 ! == "number" ||
    typeof estudante.nota2 ! == "number" ||
    !Number.isFinite(estudante.nota1) ||
    !Number.isFinite(estudante.nota2) ||
    estudante.nota1 < 0 || estudante.nota1 > 10 ||
    estudante.nota2 < 0 || estudante.nota2 > 10 
) {
    console.log("Notas inválidas para: " + estudante.nome);
        return;
}

// 5. Calcular a média
const media = calcularMedia (
    estudante.nota1,
    estudante.nota2
);
// 6. Verificar a situação do estudante
let situacao;

if (media >= 7) {
    situacao = "Aprovado";
} else {
    situacao = "Reprovado";
}
// 7. Exibir os resultados
console.log("----------------------------");
console.log("Nome: " + estudante.nome);
console.log("Média: " + media.toFixed(2));
console.log("Situação: " + situacao);
});
