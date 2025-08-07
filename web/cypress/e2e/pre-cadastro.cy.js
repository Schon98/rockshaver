
import prereg from "../support/actions/prereg";

describe("Pré Cadastro", () => {
  it("Deve realizar o pré cadastro do cliente", () => {

    prereg.start('Matheus Schon', 'mschon@mail.com')
    prereg.verify('Matheus', 'mschon@mail.com')
  });

  it("Campos obrigatórios", () => {

    prereg.start()

    prereg.alert("Nome Completo", "O campo nome é obrigatório.");
    prereg.alert("E-mail", "O campo e-mail é obrigatório.");


  });

  it("Não deve fazer o pré cadastro com o apenas com o primeiro nome", () => {

    prereg.start('Matheus', 'mschon@mail.com')
    prereg.alert('Nome Completo', 'Informe seu nome completo.')
  });

  it("Não deve fazer o pré cadastro com o apenas com e-mail incorreto", () => {

    
    prereg.start('Matheus', 'mschonmail.com')
    prereg.alert('E-mail', 'O e-mail inserido é inválido.')
  });
});
