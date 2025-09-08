import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  // --- TESTES ORIGINAIS ---
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', 'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');
    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });
});

describe('Abrigo de Animais - testes extras', () => {

  test('Pessoa não pode adotar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,CAIXA,NOVELO,LASER", 
      "RATO,NOVELO,SKATE", 
      "Rex,Bola,Bebe,Mimi,Zero"
    );
    const listaPessoa1 = resultado.lista.filter(x => x.includes("pessoa 1"));
    expect(listaPessoa1.length).toBeLessThanOrEqual(3);
  });

  test('Gatos não dividem brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,RATO,LASER", 
      "BOLA,RATO,LASER", 
      "Fofo,Mimi,Zero"
    );
    // Se ambas as pessoas podem adotar os gatos, eles ficam no abrigo
    const gatosNoAbrigo = resultado.lista.filter(x => x.includes("abrigo") && ["Fofo","Mimi","Zero"].some(g => x.startsWith(g)));
    expect(gatosNoAbrigo.length).toBeGreaterThan(0);
  });

  test('Loco precisa de companhia e ignora ordem', () => {
    // Sem outro animal na lista → vai para abrigo
    let resultado = new AbrigoAnimais().encontraPessoas(
      "SKATE,RATO", "SKATE,RATO", "Loco"
    );
    expect(resultado.lista[0]).toBe("Loco - abrigo");

    // Com outro animal na lista → pode ser adotado
    resultado = new AbrigoAnimais().encontraPessoas(
      "SKATE,RATO,BOLA", "RATO,NOVELO", "Rex,Loco"
    );
    const locoAdotado = resultado.lista.find(x => x.startsWith("Loco"));
    expect(locoAdotado.includes("pessoa 1")).toBe(true);
  });

  test('Conflito entre pessoas → animal fica no abrigo', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA", "RATO,BOLA", "Rex"
    );
    expect(resultado.lista[0]).toBe("Rex - abrigo");
  });

  test('Deve rejeitar brinquedo inválido', () => {
    // 'XPTO' é um brinquedo que não existe
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,XPTO', 'BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar lista de animais com duplicatas', () => {
    // A lista de animais tem 'Rex' duas vezes
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', '', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Loco deve ser adotado pela pessoa 2 se a pessoa 1 não puder', () => {
    // Pessoa 1 não tem os brinquedos do Loco, mas a Pessoa 2 tem (SKATE, RATO)
    // Mimi está na lista para satisfazer a regra de "companhia" do Loco
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA', 'SKATE,RATO', 'Mimi,Loco');
    const locoAdotado = resultado.lista.find(x => x.startsWith("Loco"));
    expect(locoAdotado).toBe('Loco - pessoa 2');
  });

  test('Lista final ordenada alfabeticamente pelo nome do animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA,CAIXA,NOVELO,LASER", "RATO,NOVELO,SKATE", "Bebe,Rex,Loco,Bola,Mimi"
    );
    const nomes = resultado.lista.map(x => x.split(" - ")[0]);
    const nomesOrdenados = [...nomes].sort();
    expect(nomes).toEqual(nomesOrdenados);
  });
});