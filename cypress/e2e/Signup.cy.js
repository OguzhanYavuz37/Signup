describe("Signup Form", () => {
  it("invalid email shows error", () => {
    cy.visit("http://localhost:5173");

    cy.get('[data-cy="email-input"]').type("yanlisemail");

    cy.contains("Geçerli bir email giriniz").should("exist");

    cy.get("p").should("have.length", 1);

    cy.get('[data-cy="submit-button"]').should("be.disabled");
  });

  it("invalid email and password shows two errors", () => {
    cy.visit("http://localhost:5173");

    cy.get('[data-cy="email-input"]').type("abc");

    cy.get('[data-cy="password-input"]').type("123");

    cy.get("p").should("have.length", 2);
  });

  it("button disabled if terms not checked", () => {
    cy.visit("http://localhost:5173");

    cy.get('[data-cy="email-input"]').type("test@test.com");

    cy.get('[data-cy="password-input"]').type("123456");

    cy.get('[data-cy="submit-button"]').should("be.disabled");
  });
});
