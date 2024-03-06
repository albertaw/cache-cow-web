import AddCategoryModal from "./AddCategoryModal";
import {memo} from 'react';

const { useState } = require("react");


export default function BudgetTable({budgetItems, categories, onSaveBudgetItem}) {
    
    const [showAddItemRow, setShowAddItemRow] = useState('');
    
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

    function BudgetWrapper({budgetItems}) {
        const categoryRows = []
        const groups = {};
        budgetItems.forEach((item) => {
            if (!(item.group in groups)) {
                groups[item.group] = []; 
            }  
            groups[item.group].push(item)
        });
       
        for (let key in groups) {
            categoryRows.push(
                <BudgetCategoryRow
                    key={key}
                    group={key}
                    items={groups[key]}
                />
            )
        }
        return (
            <ul className="list-unstyled mb-10">{categoryRows}</ul>
        )
    }

    function BudgetCategoryRow({items, group}) {
        const budgetItems = [];
        const plannedItems = items.filter((item) => item.isPlanned == true);
        const actualItems = items.filter((item) => item.isPlanned == false);
        const totalPlannedAmount = plannedItems.reduce((sum, item) => sum + item.amount, 0);
        const totalActualAmount = actualItems.reduce((sum, item) => sum + item.amount, 0);
        const remaining = totalPlannedAmount - totalActualAmount;

        plannedItems.forEach(item => {
            const actualAmount = actualItems
            .filter((actualItem) => actualItem.categoryId == item.categoryId)
            .reduce((total, actualItem) => total + actualItem.amount, 0)
            budgetItems.push(
                <BudgetItemRow
                    key={item.id}
                    id={item.id}
                    category={item.categoryName}
                    planned={item.amount}
                    actual={actualAmount}
                    left={item.amount - actualAmount}
                />
            )
            
        });

        return (
            <div>
                <div className="row align-items-center bg-body-secondary g-0 p-2">
                    <span className="col-5 fw-bold text-capitalize">{group}</span>
                    <span className="col-2">${totalPlannedAmount}</span>
                    <span className="col-2">${totalActualAmount}</span>
                    <span className="col-2">${remaining}</span>  
                    <button class="btn btn-sm col-1" type="button">
                        <i class="bi bi-three-dots-vertical"></i>
                    </button>
                </div>
                
                <div class="mb-3">
                    <ul className="list-unstyled">{budgetItems}</ul>
                    {
                        showAddItemRow == group ?
                        <BudgetAddItemRow 
                            group={group} /> :
                        <button type="button" class="btn btn-sm btn-primary mt-2 " onClick={() =>{setShowAddItemRow(group); }}>
                            <i class="bi bi-plus-lg"></i>  Add item  
                        </button> 
                    }
                   
                    
                
                </div>
            </div>
        )
    }


    function Option({id, name}) {
        return (
            <option value={id}>{name}</option>
        )
    }

    function BudgetAddItemRow({group}) {
        const options = []
        categories.forEach(category => {
            options.push(
                <Option 
                    key={category.id} 
                    id={category.id}
                    name={category.name} />)
        });

        return (
            <form onSubmit={onSaveBudgetItem} id={`addItemRow-${group}`} className="row g-2">
                <div className="col-5">
                    <select class="form-select" name="category" aria-label="Default select example">
                        {options}
                    </select>
                </div>
                <div className="col-4">
                    <input class="form-control" name="amount" type="text" placeholder="amount" aria-label="default input example" />
                </div>
                <div className="col-1">
                    <button type="submit" class="btn btn-primary"><i class="bi bi-check-lg"></i></button>
                </div>
                <div className="col-1">
                    <button type="button" class="btn btn-primary" onClick={() => setShowAddItemRow('')}><i class="bi bi-x-lg"></i></button>
                </div>
                <input type="hidden" name="group" value={group} />
            </form>
        )
    }

    function BudgetItemRow({category, planned, actual, left, id, onEditExpenseClick, onDeleteExpenseClick}) {
        return ( 
            <li key={id} data-cy="expenseItem" className="">
                <div className='row g-0 ps-2 pe-2 align-items-center'>
                    <span data-cy="description" className="col-5 text-capitalize">{category}</span>
                    <span data-cy="amount" className="col-2">${planned}</span>
                    <span data-cy="amount" className="col-2">${actual}</span>
                    <span data-cy="amount" className="col-2">${left}</span>
                    {/* <button class="btn btn-sm col-1" type="button">
                        <i class="bi bi-three-dots-vertical"></i>
                    </button> */}
                    {/* <div className='col-1'>
                        <button type="button" className="btn btn-lg" data-id={id} data-cy="editExpenseBtn" onClick={onEditExpenseClick} data-bs-toggle="modal" data-bs-target="#editExpenseModal"> 
                            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512"><path d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"/></svg>
                        </button> 
                    </div> 
                    <div className="col-1 text-end" onClick={onDeleteExpenseClick}>
                        <i class="bi bi-trash3"></i>
                         <svg xmlns="http://www.w3.org/2000/svg" height="16" width="12" viewBox="0 0 384 512"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>
                     
                    </div> */}
                
                </div> 
            </li>  
        )
    }

    return (
        <BudgetWrapper 
            budgetItems={budgetItems}
        />
                // <div className="mt-2 mb-10" id="">
                //     <BudgetCategoryRow 
                //         key='category0'
                //         category={{name: 'Income', type: 'income', id: 'category0'}}
                //         expenses={expenses}
                //         onSaveBudgetItem={onSaveBudgetItem} />
                //     <BudgetCategoryRow 
                //         key='category1'
                //         category={{name: 'Expenses', type: 'expense', id: 'category1'}}
                //         expenses={expenses}
                //         onSaveBudgetItem={onSaveBudgetItem} />
                //     <BudgetCategoryRow 
                //         key='category2'
                //         category={{name: 'Savings', type: 'savings', id: 'category2'}}
                //         expenses={expenses}
                //         onSaveBudgetItem={onSaveBudgetItem} />
                // </div>   
                
 
    )
}