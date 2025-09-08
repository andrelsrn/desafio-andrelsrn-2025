const ANIMAIS = {
  Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
  Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
  Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
  Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
  Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
  Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
  Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
};

class AbrigoAnimais {
  encontraPessoas(brinquedos1, brinquedos2, ordemAnimais) {
    // --- 1. PREPARAÇÃO E VALIDAÇÃO ---
    const b1 = brinquedos1.split(",").map(x => x.trim());
    const b2 = brinquedos2.split(",").map(x => x.trim());
    const animais = ordemAnimais.split(",").map(x => x.trim());

    const setAnimais = new Set(animais);
    if (setAnimais.size !== animais.length || animais.some(a => !ANIMAIS[a])) {
      return { erro: "Animal inválido" };
    }

    const todosOsBrinquedosValidos = new Set(Object.values(ANIMAIS).flatMap(a => a.brinquedos));
    const setB1 = new Set(b1);
    const setB2 = new Set(b2);
    if (setB1.size !== b1.length || setB2.size !== b2.length || [...b1, ...b2].some(b => !todosOsBrinquedosValidos.has(b))) {
      return { erro: "Brinquedo inválido" };
    }

    // --- 2. LÓGICA DE ADOÇÃO ---
    const lista = [];
    const adotados = { "pessoa 1": 0, "pessoa 2": 0 };

    const podeAdotar = (animal, brinquedosPessoa) => {
      const favs = ANIMAIS[animal].brinquedos;

      // Regra 6: Loco não se importa com a ordem, apenas se a pessoa tem os brinquedos.
      if (animal === "Loco") {
        return favs.every(brinquedo => brinquedosPessoa.includes(brinquedo));
      }

      // Regras 1 e 2: A ordem dos brinquedos favoritos importa para os outros animais.
      let favIndex = 0;
      for (const b of brinquedosPessoa) {
        if (b === favs[favIndex]) {
          favIndex++;
        }
        if (favIndex === favs.length) break;
      }
      return favIndex === favs.length;
    };

    for (const animal of animais) {
      const p1Pode = adotados["pessoa 1"] < 3 && podeAdotar(animal, b1);
      const p2Pode = adotados["pessoa 2"] < 3 && podeAdotar(animal, b2);

      let dono = "abrigo";

      // Regra 6: Loco só pode ser adotado se houver outro animal na lista (companhia).
      if (animal === "Loco") {
        if (animais.length > 1) {
          if (p1Pode && !p2Pode) dono = "pessoa 1";
          else if (p2Pode && !p1Pode) dono = "pessoa 2";
        }
      } else {
        // Regra 4: Se ambas as pessoas podem adotar, o animal fica no abrigo (empate).
        if (p1Pode && !p2Pode) {
          dono = "pessoa 1";
        } else if (p2Pode && !p1Pode) {
          dono = "pessoa 2";
        }
      }

      if (dono !== "abrigo") {
        adotados[dono]++;
      }
      lista.push(`${animal} - ${dono}`);
    }

    // --- 3. RETORNO ---
    lista.sort();
    return { lista };
  }
}
export { AbrigoAnimais };