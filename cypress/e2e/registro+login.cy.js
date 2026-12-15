import { faker } from '@faker-js/faker';
let nome = faker.person.fullName()
let email = faker.internet.email()
let telefone = faker.phone.number()
let senha = faker.phone.number()
let emailjs = `leonardo${Date.now()}@teste.com`

describe('Funcionalidade : registro + login', () => {
  it('Deve fazer registro e login com sucesso', () => {
    cy.visit('register.html')
    cy.registro(nome,emailjs,telefone,senha,senha)
    cy.get('#user-name').should("contain",nome)
    cy.url().should("include","dashboard")
    cy.get('#user-name').click()
    cy.visit("login.html")
    cy.login(emailjs,senha)
    cy.get('#user-name').should("contain",nome)
    cy.url().should("include","dashboard")
    
  })
})