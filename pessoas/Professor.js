const Pessoa = require('./Pessoa');

class Professor extends Pessoa {
  #disciplina;

  setDisciplina(disciplina) {
    if (disciplina) {
      if (disciplina.trim() !== "") {
        this.#disciplina = disciplina;
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  getDisciplina() {
    return this.#disciplina;
  }

  setEmail(email) {
    if (email) {
      if (super.setEmail(email) && email.endsWith(".edu.br")) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }
}

module.exports = Professor;
