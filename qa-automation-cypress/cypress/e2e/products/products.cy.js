import LoginPage from '../../support/pages/LoginPage'
import ProductsPage from '../../support/pages/ProductsPage'

let users

describe('Products', () => {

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

  it('Deve listar produtos com sucesso', () => {

    ProductsPage.validarProdutosVisiveis()

  })

  it('Deve adicionar produto ao carrinho', () => {

    ProductsPage.adicionarProdutoAoCarrinho()

    ProductsPage.validarBadgeCarrinho('1')

  })

  it('Deve remover produto do carrinho', () => {

    ProductsPage.adicionarProdutoAoCarrinho()

    ProductsPage.removerProdutoDoCarrinho()

    cy.get('.shopping_cart_badge')
      .should('not.exist')

  })

})