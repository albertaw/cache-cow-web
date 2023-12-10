describe('Create a budget page', () => {
    //Edit a budget
//changing the amount updates the remaining amount shown
//clicking the edit and save icons toggle the edit view
    it('Edit budget amount', () => {
        cy.visit('/')
        cy.get('input[name=budget').type(5000)
        cy.get('#remaining').should('have.text', '$ 5000')
        cy.get('#btnSaveBudgetAmount').click()
        cy.get('#budgetItem').should('be.visible')
        cy.get('#budgetItem').should('contain.text', '$ 5000')
        cy.get('#btnEditBudgetAmount').click()
        cy.get('#budgetEdit').should('be.visible')
        cy.get('#budgetEdit').should('have.value', 5000)
    })
//Create an expense
//Given a category does not exist, when a new expense is created then the category is created and added to the page with the expense.
//Given a category exists, when an expense is created it is added to that category.
    it('Create expense', () => {
        cy.visit('/')
        cy.get('input[name=budget').type(5000)
        cy.get('#btnAddExpense').click()
        cy.get('[data-cy="saveBtn"]').should('be.disabled')
        //create expense with default category
        cy.get('#createExpenseModal>[data-cy="descriptionInput"').type('Rent')
        cy.get('[data-cy="amountInput"').type(2000)
        cy.get('[data-cy="saveBtn"]').should('not.be.disabled')
        cy.get('[data-cy="saveBtn"]').click()
        cy.get('[data-cy="categoryHeader').should('have.text', 'Bills and Utilities')
        cy.get('[data-cy="description"]').should('have.text', 'Rent')
        cy.get('[data-cy="amount"]').should('have.text', '2000')
        
    })
//Edit an expense
//Changing an expense’s description should update it on the screen.
//Changing an expense’s category should move it to the new category.
//Changing an expense’s amount should update it on the screen and update the remaining amount.

//Delete an expense
//Deleting an expense should remove it from the screen and update the remaining amount.
//Changing an expense’s description should update it on the screen.
//Changing an expense’s category should move it to the new category.
//Changing an expense’s amount should update it on the screen and update the remaining amount.
});