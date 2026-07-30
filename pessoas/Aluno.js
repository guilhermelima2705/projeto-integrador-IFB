const Pessoa = require('./Pessoa');
const util = require('../biblioteca/util');

class Aluno extends Pessoa {
  #matricula;

  setMatricula(matricula) {
    if (matricula) {
      if (util.validarMatricula(matricula)) {
        this.#matricula = matricula;
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  getMatricula() {
    return this.#matricula;
  }
}

module.exports = Aluno;
