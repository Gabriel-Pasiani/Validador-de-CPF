function ValidaCPF(cpf) {
  Object.defineProperty(this, "cpfLimpo", {
    get: function () {
      return cpf.replace(/\D+/g, "");
    },
  });
}

ValidaCPF.prototype.validacao = function () {
  if (typeof this.cpfLimpo === "undefined") return false;
  if (this.cpfLimpo.length !== 11) return false;
  if (this.isSequencia()) return false;

  const cpfParcial = this.cpfLimpo.slice(0, -2);

  const digito1 = this.criaDigito(cpfParcial);
  const digito2 = this.criaDigito(cpfParcial + digito1);

  const novoCpf = cpfParcial + digito1 + digito2;

  return novoCpf === this.cpfLimpo;
};

ValidaCPF.prototype.criaDigito = function (cpfParcial) {
  const cpfArray = Array.from(cpfParcial);

  let contadorRegressivo = cpfParcial.length + 1;
  let total = cpfArray.reduce((ac, val) => {
    ac += contadorRegressivo * Number(val);

    contadorRegressivo--;
    return ac;
  }, 0);
  digito = 11 - (total % 11);
  return digito > 9 ? "0" : String(digito);
};

ValidaCPF.prototype.isSequencia = function () {
  return this.cpfLimpo[0].repeat(this.cpfLimpo.length) === this.cpfLimpo;
  // cpfs sequencias tipo 111.111.111-11 geralmente validam como true
  // o metodo isSequencia faz com que ele cheque se é uma sequencia
  // para evitar usuarios maliciosos
};

const cpf = new ValidaCPF("111.111.111-11");

if (cpf.validacao()) {
  console.log("CPF Válido");
} else {
  console.log("CPF Inválido");
}
