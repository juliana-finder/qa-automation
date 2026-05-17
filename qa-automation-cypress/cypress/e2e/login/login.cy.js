import LoginPage from '../../support/pages/LoginPage'

let users

describe('Login', () => {

  beforeEach(() => {
    cy.fixture('users').then((data) => {
      users = data
    })
  })

  it('Deve realizar login com sucesso', () => {

  LoginPage.acessarLogin()

  cy.login(
    users.validUser.username,
    users.validUser.password
  )

  cy.url().should('include', '/inventory.html')

})

  it('Deve exibir mensagem ao realizar login inválido', () => {

  LoginPage.acessarLogin()

  cy.login(
    users.invalidUser.username,
    users.invalidUser.password
  )

  LoginPage.validarMensagemErro(
    'Epic sadface: Username and password do not match'
  )
  })

})