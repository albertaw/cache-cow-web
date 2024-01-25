const { useState } = require("react");

export function BudgetTable({expenses}) {
    // const [name, setName] = useState('')
    // const [amount, setAmount] = useState('')
    //const [expenses, setExpenses] = useState([])
    function BudgetHeaderRow() {
        return (
            <div class="accordion-item">
                <div class="accordion-header">
                    <button data-cy="categoryHeader" class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target='.accordion-collapse' aria-expanded="false" aria-controls="flush-collapseOne">
                        <span className="col-5">Category</span>
                        <span className="col-2">Planned</span>
                        <span className="col-2">Actual</span>
                        <span className="col-2">Remaining</span>
                    </button>
                </div>
            </div>
        )
    }

    function BudgetCategoryRow({category, expenses, onEditExpenseClick, onDeleteExpenseClick}) {
        const budgetItems = [];
        const categoryItems = expenses.filter((expense) => expense.categoryType == category.type);
        let totalActual = 0;
        categoryItems.forEach(expense => {
            const actual = expense.tracked.reduce((sum, item) => sum + item.amount, 0);
            totalActual += actual;
            budgetItems.push(
                <BudgetItemRow
                    key={expense.id}
                    id={expense.id}
                    name={expense.categoryName}
                    planned={expense.amount}
                    actual={actual}
                    left={expense.amount - actual}
                    onEditExpenseClick={onEditExpenseClick}
                    onDeleteExpenseClick={onDeleteExpenseClick} />
            )
            
        });

        const planned = categoryItems.reduce((sum, item) => sum + item.amount, 0);
        const remaining = planned - totalActual;

        return (
                <div class="accordion-item">
                    <div class="accordion-header">
                        <button data-cy="categoryHeader" class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={'#'+category.id} aria-expanded="false" aria-controls={category.id}>
                         
                            <span className="col-5 fw-bold">{category.name}</span>
                            <span className="col-2 text-end">{planned}</span>
                            <span className="col-2 text-end">{totalActual}</span>
                            <span className="col-2 text-end">{remaining}</span>
                         
                        </button>
                    </div>
                    <div id={category.id} class="accordion-collapse collapse show">
                        <div class="accordion-body">
                            <ul className="list-unstyled">{budgetItems}</ul>
                            {/* <div className="row g-0 mb-2">
                                <span className="col-5 fw-bold">Total</span>
                                <span className="col-2">{planned}</span>
                                <span className="col-2">{actual}</span>
                                <span className="col-2">{remaining}</span>
                            </div> */}
                            <button type="button" class="btn btn-secondary btn-sm">Add item</button>
                        </div>
                    </div>
                </div>
        )
    }

    function BudgetItemRow({name, planned, actual, left, id, onEditExpenseClick, onDeleteExpenseClick}) {
        return ( 
            <li key={id} data-cy="expenseItem">
                <div className='row mb-3 g-0 align-items-center'>
                    <div className='col-5'>
                        <span data-cy="description" className="text-capitalize">{name}</span>
                    </div>
                    <div className='col-2 text-end'>
                        <span data-cy="amount">${planned}</span>
                    </div>
                    <div className='col-2 text-end'>
                        <span data-cy="amount">${actual}</span>
                    </div>
                    <div className='col-2 text-end'>
                        <span data-cy="amount">${left}</span>
                    </div>
                    {/* <div className='col-1'>
                        <button type="button" className="btn btn-lg" data-id={id} data-cy="editExpenseBtn" onClick={onEditExpenseClick} data-bs-toggle="modal" data-bs-target="#editExpenseModal"> 
                            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512"><path d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"/></svg>
                        </button> 
                    </div> */}
                    <div className="col-1 text-end" onClick={onDeleteExpenseClick}>
                        <i class="bi bi-trash3"></i>
                        {/* <svg xmlns="http://www.w3.org/2000/svg" height="16" width="12" viewBox="0 0 384 512"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg> */}
                     
                    </div>
                
                </div> 
            </li>  
        )
    }

    return (
        <div>

                <div className="accordion accordion-flush mb-10" id="accordionFlushExample">
                    <BudgetCategoryRow 
                        category={{name: 'Income', type: 'income', id: 'category0'}}
                        expenses={expenses} />
                    <BudgetCategoryRow 
                        category={{name: 'Expenses', type: 'expense', id: 'category1'}}
                        expenses={expenses} />
                    <BudgetCategoryRow 
                        category={{name: 'Savings', type: 'savings', id: 'category2'}}
                        expenses={expenses} />
                </div>    
        </div>
    )
}