import { cartSelectors } from '../selectors/cartSelectors'

class CartPage {

  validarProdutoNoCarrinho() {

    cy.contains('Sauce Labs Backpack')
      .should('be.visible')

  }

  removerProdutoDoCarrinho() {

    cy.get(cartSelectors.removeButton)
      .click()

  }

  validarCarrinhoVazio() {

    cy.get(cartSelectors.cartItem)
      .should('not.exist')

  }

  clicarCheckout() {

    cy.get(cartSelectors.checkoutButton)
      .click()

  }

}

export default new CartPage()