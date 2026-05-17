import { loginSelectors } from '../selectors/loginSelectors'

class LoginPage {

  acessarLogin() {
    cy.visit('/')
  }

  preencherUsuario(usuario) {
    cy.get(loginSelectors.usernameInput)
      .type(usuario)
  }

  preencherSenha(senha) {
    cy.get(loginSelectors.passwordInput)
      .type(senha)
  }

  clicarEntrar() {
    cy.get(loginSelectors.loginButton)
      .click()
  }

  validarMensagemErro() {
    cy.get(loginSelectors.errorMessage)
      .should('be.visible')
  }

}

export default new LoginPage()