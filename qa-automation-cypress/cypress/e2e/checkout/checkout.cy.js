import LoginPage from '../../support/pages/LoginPage'
import ProductsPage from '../../support/pages/ProductsPage'
import CartPage from '../../support/pages/CartPage'
import CheckoutPage from '../../support/pages/CheckoutPage'

let users

describe('Checkout', () => {

  beforeEach(() => {

    cy.fixture('users').then((data) => {

      users = data

      LoginPage.acessarLogin()

      cy.login(
        users.validUser.username,
        users.validUser.password
      )

    })

  })

  it('Deve finalizar compra com sucesso', () => {

    ProductsPage.adicionarProdutoAoCarrinho()

    ProductsPage.acessarCarrinho()

    CartPage.validarProdutoNoCarrinho()

    CartPage.clicarCheckout()

    CheckoutPage.preencherDadosCheckout(
      'Juliana',
      'Finder',
      '89200000'
    )

    CheckoutPage.continuarCheckout()

    CheckoutPage.finalizarCompra()

    CheckoutPage.validarCompraRealizada()

  })

})