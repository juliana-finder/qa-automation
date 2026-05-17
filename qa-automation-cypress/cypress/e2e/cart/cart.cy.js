import LoginPage from '../../support/pages/LoginPage'
import ProductsPage from '../../support/pages/ProductsPage'
import CartPage from '../../support/pages/CartPage'

let users

describe('Cart', () => {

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

  it('Deve exibir produto no carrinho', () => {

    ProductsPage.adicionarProdutoAoCarrinho()

    ProductsPage.acessarCarrinho()

    CartPage.validarProdutoNoCarrinho()

  })

  it('Deve remover produto do carrinho', () => {

    ProductsPage.adicionarProdutoAoCarrinho()

    ProductsPage.acessarCarrinho()

    CartPage.removerProdutoDoCarrinho()

    CartPage.validarCarrinhoVazio()

  })

})