import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais - Testes Enxutos', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido ou duplicado', () => {
    const resultado1 = new AbrigoAnimais().encontraPessoas('RATO,FOFO', 'RATO,BOLA', 'Rex'); // inválido
    const resultado2 = new AbrigoAnimais().encontraPessoas('RATO,RATO', 'RATO,BOLA', 'Mimi'); // duplicado
    expect(resultado1.erro).toBe('Brinquedo inválido');
    expect(resultado1.lista).toBeFalsy();
    expect(resultado2.erro).toBe('Brinquedo inválido');
    expect(resultado2.lista).toBeFalsy();
  });

  test('Deve adotar animal corretamente, inclusive intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
  });

  test('Gatos e empate: animais vão para abrigo se ambas podem adotar', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,RATO,LASER', 'BOLA,RATO,LASER', 'Fofo,Rex');
    expect(resultado.lista[0]).toBe('Fofo - abrigo'); // gato
    expect(resultado.lista[1]).toBe('Rex - abrigo');  // outro animal
  });

  test('Limite de 3 animais por pessoa', () => {
  const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,CAIXA,NOVELO,SKATE', 'RATO,NOVELO', 'Rex,Bola,Loco,Zero');
  expect(resultado.lista[0]).toBe('Bola - pessoa 1');
  expect(resultado.lista[1]).toBe('Loco - pessoa 1');  
  expect(resultado.lista[2]).toBe('Rex - pessoa 1');
  expect(resultado.lista[3]).toBe('Zero - abrigo');
});

test('Loco não se importa com ordem se tiver outro animal adotado', () => {
  const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,SKATE', 'LASER', 'Rex,Loco');
  expect(resultado.lista[0]).toBe('Loco - pessoa 1'); // com companhia
  expect(resultado.lista[1]).toBe('Rex - pessoa 1');
});

});
