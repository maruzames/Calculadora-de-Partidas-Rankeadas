function calcularRankeadas(vitorias, derrotas) {
  let saldoVitorias = vitorias - derrotas;
  let nivel = "";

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

  return `O Herói tem de saldo de **${saldoVitorias}** está no nível de **${nivel}**`;
}

// Exemplo de uso com laço para testar múltiplos jogadores
let jogadores = [

  { vitorias: 5, derrotas: 2 },
  { vitorias: 18, derrotas: 5 },
  { vitorias: 55, derrotas: 10 },
  { vitorias: 101, derrotas: 20 }
];

for (let i = 0; i < jogadores.length; i++) {
  let resultado = calcularRankeadas(jogadores[i].vitorias, jogadores[i].derrotas);
  console.log(resultado);
}
