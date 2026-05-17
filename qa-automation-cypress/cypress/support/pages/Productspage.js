import { productsSelectors } from '../selectors/productsSelectors'

class ProductsPage {

  validarProdutosVisiveis() {

    cy.get(productsSelectors.inventoryItems)
      .should('have.length.greaterThan', 0)

  }

  adicionarProdutoAoCarrinho() {

    cy.get(productsSelectors.addBackpackButton)
      .click()

  }

  removerProdutoDoCarrinho() {

    cy.get(productsSelectors.removeBackpackButton)
      .click()

  }

  validarBadgeCarrinho(quantidade) {

    cy.get(productsSelectors.cartBadge)
      .should('contain', quantidade)

  }

  acessarCarrinho() {

    cy.get(productsSelectors.cartButton)
      .click()

  }

}

export default new ProductsPage()