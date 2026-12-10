import Game from "../utils/Game";
import { profileColorValues } from "../utils/colors";

const movementFocuses = [
  "Mãos (Gestos finos)",
  "Braços (Coordenação ampla)",
  "Pernas (Deslocamento)",
  "Tronco (Postura)",
  "Cabeça / Pescoço",
];

const gameCatalog = [
  ["Jogo 1", "Memória", "Memória", "Desafios para reconhecer e combinar informações visuais."],
  ["Jogo 2", "Atenção", "Atenção", "Desafios para localizar estímulos e manter o foco durante a atividade."],
  ["Jogo 3", "Coordenação", "Coordenação Motora", "Atividades para praticar movimentos e coordenação motora."],
  ["Jogo 4", "Linguagem", "Linguagem", "Atividades para trabalhar compreensão e expressão da linguagem."],
  ["Jogo 5", "Raciocínio", "Raciocínio Lógico", "Desafios para organizar informações e resolver problemas."],
];

export function createInitialGames() {
  return gameCatalog.map(
    ([name, category, skill, description], index) =>
      new Game(
        name,
        category,
        skill,
        profileColorValues[index % profileColorValues.length],
        movementFocuses,
        description,
      ),
  );
}
