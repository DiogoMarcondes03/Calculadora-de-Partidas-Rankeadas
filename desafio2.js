// Calculadora de Partidas Rankeadas

// Função que calcula o saldo e determina o nível do jogador
function calcularNivel(vitorias, derrotas) {
    // Calcula o saldo de rankeadas (vitórias - derrotas)
    const saldoVitorias = vitorias - derrotas;
    let nivel;
    
    // Determina o nível baseado na quantidade de vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    }
    
    // Retorna um objeto com o saldo e o nível
    return {
        saldo: saldoVitorias,
        nivel: nivel
    };
}

// Exemplos de uso
const vitorias = 75;
const derrotas = 20;

// Chama a função e armazena o resultado
const resultado = calcularNivel(vitorias, derrotas);

// Exibe a mensagem final
console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);

// Mais exemplos para testar diferentes níveis:
console.log("\n=== Exemplos de diferentes níveis ===\n");

const exemplos = [
    { vitorias: 5, derrotas: 2 },      // Ferro
    { vitorias: 15, derrotas: 5 },     // Bronze
    { vitorias: 35, derrotas: 10 },    // Prata
    { vitorias: 65, derrotas: 15 },    // Ouro
    { vitorias: 85, derrotas: 10 },    // Diamante
    { vitorias: 95, derrotas: 5 },     // Lendário
    { vitorias: 120, derrotas: 10 }    // Imortal
];

exemplos.forEach((exemplo, index) => {
    const res = calcularNivel(exemplo.vitorias, exemplo.derrotas);
    console.log(`Exemplo ${index + 1}: O Herói tem de saldo de ${res.saldo} está no nível de ${res.nivel}`);
});