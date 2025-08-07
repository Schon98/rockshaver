class PreRegPag {
  fillForm(fullname, email) {
    cy.get("form h2").should("be.visible").and("have.text", "Seus dados");

    cy.get('input[name="fullname"]').type(fullname);
    cy.get('input[name="email"]').type(email);
  }

  submit() {
    cy.contains("button[type=submit]", "Continuar").click();
  }

  verifyPreReg(firstname, email) {
    cy.get(".user-name")
      .should("be.visible")
      .and("have.text", "Olá, " + firstname);

    cy.get(".user-email").should("be.visible").and("have.text", email);
  }
  alertHave(fieldnname, text) {
    cy.contains("label", fieldnname)
      .parent()
      .find(".alert-msg")
      .and("have.text", text);
  }
}

export default new PreRegPag();
