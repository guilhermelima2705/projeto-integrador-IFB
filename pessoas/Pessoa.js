const util = require('../biblioteca/util');

class Pessoa {
  #nome;
  #email;

  setNome(nome) {
    if (nome) {
      if (nome.trim() !== "") {
        this.#nome = nome;
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  getNome() {
    return this.#nome;
  }

  setEmail(email) {
    if (email) {
      if (util.validarEmail(email)) {
        this.#email = email;
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  getEmail() {
    return this.#email;
  }
}

module.exports = Pessoa;
