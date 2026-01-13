class ValidaCPF {
  constructor(cpfEnviado) {
    Object.defineProperty(this, "cpfLimpo", {
      enumerable: true,
      value: cpfEnviado.replace(/\D+/g, ""),
    });
  }

  isSequencia() {
    return this.cpfLimpo[0].repeat(11) === this.cpfLimpo;
  }

  geraNovoCPF() {
    const cpfParcial = this.cpfLimpo.slice(0, -2);
    // const digito1 = this.geraDigito(cpfParcial)
    // const digito2 = this.geraDigito(cpfParcial + digito1)
    // ao tornar o metodo static, devemos trocar o this pelo nome da classe
    const digito1 = ValidaCPF.geraDigito(cpfParcial);
    const digito2 = ValidaCPF.geraDigito(cpfParcial + digito1);

    this.novoCPF = cpfParcial + digito1 + digito2;
  }

  static geraDigito(cpfParcial) {
    // Quando não usamos this dentro do metodo, significa que ele pode
    // se tornar static

    let total = 0;
    let reverso = cpfParcial.length + 1;

    for (let i of cpfParcial) {
      total += reverso * Number(i);
      reverso--;
    }
    const digito = 11 - (total % 11);
    return digito > 9 ? "0" : String(digito);
  }
  valida() {
    if (this.cpfLimpo.length > 11) return false;
    if (this.cpfLimpo === "undefined") return false;
    if (this.isSequencia()) return false;
    this.geraNovoCPF();

    return this.novoCPF === this.cpfLimpo;
  }

  eValido() {
    if (this.valida()) {
      console.log("CPF Válido");
    } else {
      console.log("CPF Inválido");
    }
  }
}

const cpf = new ValidaCPF("193.888.420-57");
cpf.eValido();

const cpf2 = new ValidaCPF("111.111.111-11");
cpf2.eValido();
