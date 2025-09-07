class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const animais = {
        'Rex': {tipo: 'cão', brinquedos: ['RATO', 'BOLA']},
        'Mimi': {tipo: 'gato', brinquedos: ['BOLA', 'LASER']},
        'Fofo': {tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER']},
        'Zero': {tipo: 'gato', brinquedos: ['RATO', 'BOLA']},
        'Bola': {tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO']},
        'Bebe': {tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA']},
        'Loco': {tipo: 'jabuti', brinquedos: ['SKATE', 'RATO']}
      };

      const brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];

      const pessoa1 = this.validarBrinquedos(brinquedosPessoa1, brinquedosValidos);
      const pessoa2 = this.validarBrinquedos(brinquedosPessoa2, brinquedosValidos);
      const listaAnimaisValidados = this.validarAnimais(ordemAnimais, animais);

      const resultado = [];
      const qtdAnimaisAdotadosPessoa1 = { contador: 0 };
      const qtdAnimaisAdotadosPessoa2 = { contador: 0 };
      const animaisAdotados = [];

      for (const nomeAnimal of listaAnimaisValidados) {
        const animal = animais[nomeAnimal];
        const quemAdota = this.determinarAdocao(
          nomeAnimal, animal, pessoa1, pessoa2, 
          qtdAnimaisAdotadosPessoa1, qtdAnimaisAdotadosPessoa2, animaisAdotados
        );
        
        resultado.push(`${nomeAnimal} - ${quemAdota}`);
        
        if (quemAdota !== 'abrigo') {
          animaisAdotados.push(nomeAnimal);
        }
      }

      resultado.sort();

      return { lista: resultado };

    } catch (error) {
      return { erro: error.message };
    }
  }

  validarBrinquedos(brinquedosPessoas, brinquedosValidos) {
    const brinquedos = brinquedosPessoas.split(',').map(brinquedos => brinquedos.trim());
    const brinquedosUnicos = new Set();
    
    for (const brinquedo of brinquedos) {
      if (!brinquedosValidos.includes(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
      if (brinquedosUnicos.has(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
      brinquedosUnicos.add(brinquedo);
    }
    
    return brinquedos;
  }

  validarAnimais(ordemAnimais, animais) {
    const listaAnimaisValidados = ordemAnimais.split(',').map(nomeAnimal => nomeAnimal.trim());
    const animaisUnicos = new Set();
    
    for (const animal of listaAnimaisValidados) {
      if (!animais[animal]) {
        throw new Error('Animal inválido');
      }
      if (animaisUnicos.has(animal)) {
        throw new Error('Animal inválido');
      }
      animaisUnicos.add(animal);
    }
    
    return listaAnimaisValidados;
  }

  // Regra 1 && 2
  podeAdotar(brinquedosAnimal, brinquedosPessoa) {
    let indicePessoa = 0;
    
    for (const brinquedoAnimal of brinquedosAnimal) {
      let brinquedoEncontrado = false;
      
      for (let i = indicePessoa; i < brinquedosPessoa.length; i++) {
        if (brinquedosPessoa[i] === brinquedoAnimal) {
          indicePessoa = i + 1;
          brinquedoEncontrado = true;
          break;
        }
      }
      
      if (!brinquedoEncontrado) {
        return false;
      }
    }
    
    return true;
  }

  determinarAdocao(nomeAnimal, animal, pessoa1, pessoa2, qtdAnimaisAdotadosPessoa1, qtdAnimaisAdotadosPessoa2, animaisAdotados) {
    // Regra 6: Loco não se importa com a ordem dos seus brinquedos desde que tenha outro animal como companhia
    const nomeLoco = nomeAnimal === 'Loco';
    let pessoa1PodeAdotar, pessoa2PodeAdotar;
    
    if (nomeLoco && animaisAdotados.length > 0) {
      pessoa1PodeAdotar = animal.brinquedos.every(brinquedo => pessoa1.includes(brinquedo));
      pessoa2PodeAdotar = animal.brinquedos.every(brinquedo => pessoa2.includes(brinquedo));
    } else {
      pessoa1PodeAdotar = this.podeAdotar(animal.brinquedos, pessoa1);
      pessoa2PodeAdotar = this.podeAdotar(animal.brinquedos, pessoa2);
    }

    // Regra 5: Uma pessoa não pode levar mais de três animais para casa
    if (pessoa1PodeAdotar && qtdAnimaisAdotadosPessoa1.contador >= 3) {
      pessoa1PodeAdotar = false;
    }
    if (pessoa2PodeAdotar && qtdAnimaisAdotadosPessoa2.contador >= 3) {
      pessoa2PodeAdotar = false;
    }

    // Regra 3: Gatos não dividem seus brinquedos
    if (animal.tipo === 'gato') {
      const temBrinquedosComuns = animal.brinquedos.some(brinquedo => 
        pessoa1.includes(brinquedo) && pessoa2.includes(brinquedo)
      );
      
      if (temBrinquedosComuns && pessoa1PodeAdotar && pessoa2PodeAdotar) {
        return 'abrigo';
      }
    }

    // Regra 4: Se ambas as pessoas tiverem condições de adoção, ninguém fica com o animal (tadinho)
    if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
      return 'abrigo';
    }
    
    if (pessoa1PodeAdotar) {
      qtdAnimaisAdotadosPessoa1.contador++;
      return 'pessoa 1';
    } else if (pessoa2PodeAdotar) {
      qtdAnimaisAdotadosPessoa2.contador++;
      return 'pessoa 2';
    } else {
      return 'abrigo';
    }
  }
}

export {AbrigoAnimais as AbrigoAnimais};