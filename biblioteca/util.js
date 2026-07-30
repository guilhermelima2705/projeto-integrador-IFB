function validarEmail(email) {
  if (email) {
    if (email.includes("@") && (email.endsWith(".com") || email.endsWith(".edu.br"))) {
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
}

function validarMatricula(matricula) {
  if (matricula) {
    if (matricula.toString().trim() !== "") {
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
}

function validarCPF(cpf) {
  if (cpf) {
    if (cpf.toString().trim() !== "") {
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
}

module.exports = {
  validarEmail,
  validarMatricula,
  validarCPF
};
