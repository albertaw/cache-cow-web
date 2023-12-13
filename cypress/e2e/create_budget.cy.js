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
        cy.get('input[name=budget').should('have.value', 5000)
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
        cy.get('#createExpenseModal').find('[data-cy="descriptionInput"]').type('Rent')
        cy.get('#createExpenseModal').find('[data-cy="amountInput"]').type(2000)
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').should('not.be.disabled')
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').click()
        cy.get('#remaining').should('have.text', '$ 3000')
       
        //create expense in different category
        cy.get('#btnAddExpense').click()
        cy.get('#createExpenseModal').find('[data-cy="categorySelect"]').select('4')
        cy.get('#createExpenseModal').find('[data-cy="descriptionInput"]').type('Vacation')
        cy.get('#createExpenseModal').find('[data-cy="amountInput"]').type(500)
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').click()
        cy.get('#remaining').should('have.text', '$ 2500')
        
        cy.get('#btnAddExpense').click()
        cy.get('#createExpenseModal').find('[data-cy="categorySelect"]').select('4')
        cy.get('#createExpenseModal').find('[data-cy="descriptionInput"]').type('School')
        cy.get('#createExpenseModal').find('[data-cy="amountInput"]').type(1000)
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').click()
        cy.get('#remaining').should('have.text', '$ 1500')

        cy.get('[data-cy="categoryHeader"]').eq(0).should('have.text', 'Bills and Utilities')
        cy.get('[data-cy="categoryHeader"]').eq(1).should('have.text', 'Savings')
        cy.get('.accordion-item').eq(0).find('[data-cy="description"]').should('have.text', 'Rent')
        cy.get('.accordion-item').eq(0).find('[data-cy="amount"]').should('have.text', '$ 2000')
        cy.get('.accordion-item').eq(1).find('.accordion-body ul > li').eq(0).find('[data-cy="description"]').should('have.text', 'Vacation')
        cy.get('.accordion-item').eq(1).find('.accordion-body ul > li').eq(0).find('[data-cy="amount"]').should('have.text', '$ 500')
        cy.get('.accordion-item').eq(1).find('.accordion-body ul > li').eq(1).find('[data-cy="description"]').should('have.text', 'School')
        cy.get('.accordion-item').eq(1).find('.accordion-body ul > li').eq(1).find('[data-cy="amount"]').should('have.text', '$ 1000')
       
    })
    //Edit an expense
    //Changing an expense’s description should update it on the screen.
    //Changing an expense’s category should move it to the new category.
    //Changing an expense’s amount should update it on the screen and update the remaining amount.
    it('Edit an expense', () => {
        cy.visit('/')
        cy.get('input[name=budget').type(5000)
        cy.get('#btnAddExpense').click()

        //create expense with default category
        cy.get('#createExpenseModal').find('[data-cy="descriptionInput"]').type('Rent')
        cy.get('#createExpenseModal').find('[data-cy="amountInput"]').type(2000)
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').should('not.be.disabled')
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').click()

        cy.get('#remaining').should('have.text', '$ 3000')
        
        cy.get('.accordion-item').eq(0).find('[data-cy="editExpenseBtn"]').click()
        cy.get('#editExpenseModal').find('[data-cy="categorySelect"]').select('4')
        cy.get('#editExpenseModal').find('[data-cy="descriptionInput"]').clear().type('Vacation')
        cy.get('#editExpenseModal').find('[data-cy="amountInput"]').clear().type(500)
        cy.get('#editExpenseModal').find('[data-cy="saveBtn"]').click()

        cy.get('#remaining').should('have.text', '$ 4500')
        cy.get('[data-cy="categoryHeader"]').eq(0).should('have.text', 'Savings')
        cy.get('.accordion-item').eq(0).find('[data-cy="description"]').should('have.text', 'Vacation')
        cy.get('.accordion-item').eq(0).find('[data-cy="amount"]').should('have.text', '$ 500')

    })
    //Delete an expense
    //Deleting an expense should remove it from the screen and update the remaining amount.
    //Changing an expense’s description should update it on the screen.
    //Changing an expense’s category should move it to the new category.
    //Changing an expense’s amount should update it on the screen and update the remaining amount.
    it('Delete an expense', () => {
        cy.visit('/')
        cy.get('#btnAddExpense').click()
        cy.get('#createExpenseModal').find('[data-cy="descriptionInput"]').type('Rent')
        cy.get('#createExpenseModal').find('[data-cy="amountInput"]').type(2000)
        cy.get('#createExpenseModal').find('[data-cy="saveBtn"]').click()

        cy.get('#remaining').should('have.text', '$ -2000')

        cy.get('.accordion-item').eq(0).find('[data-cy="deleteExpenseBtn"]').click()
        cy.get('.accordion').children().should('have.length', 0)
        
    })
});