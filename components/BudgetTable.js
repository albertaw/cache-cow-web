import AddCategoryModal from "./AddCategoryModal";
import {memo} from 'react';

const { useState } = require("react");


export default function BudgetTable({
    budgetItems, 
    categories, 
    showAddItemRow,
    onCreateBudgetItem,
    onUpdateBudgetItem,
    onDeleteBudgetItem,
    onSetShowAddItemRow
}) {
    
    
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
        const groups = {income: [], expenses: [], savings:[]};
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
        const result = [];
        const plannedItems = items.filter((item) => item.isPlanned == true);
        const actualItems = items.filter((item) => item.isPlanned == false);
        const totalPlannedAmount = plannedItems.reduce((sum, item) => sum + item.amount, 0);
        const totalActualAmount = actualItems.reduce((sum, item) => sum + item.amount, 0);
        const remaining = totalPlannedAmount - totalActualAmount;

        plannedItems.forEach(item => {
            const actualAmount = actualItems
            .filter((actualItem) => actualItem.categoryId == item.categoryId)
            .reduce((total, actualItem) => total + actualItem.amount, 0)
            result.push(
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
                    <button class="btn btn-sm text-end col-1" type="button">
                        <i class="bi bi-three-dots-vertical"></i>
                    </button>
                </div>
                
                <div class="mb-3">
                    <ul className="list-unstyled">{result}</ul>
                    {
                        showAddItemRow == group ?
                        <BudgetAddItemRow 
                            group={group} /> :
                        <button type="button" class="btn btn-sm btn-primary mt-2 " onClick={() =>{onSetShowAddItemRow(group); }}>
                            <i class="bi bi-plus-lg"></i>  Add item  
                        </button> 
                    }
                   
                    
                
                </div>
            </div>
        )
    }


    function Option({id, name, isSelected}) {
        const elem = 
            isSelected ?
            <option value={id} selected>{name}</option> :
            <option value={id}>{name}</option>
        
        return (
            elem 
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
            <form onSubmit={onCreateBudgetItem} id={`addItemRow-${group}`} className="row g-2">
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
                    <button type="button" class="btn btn-primary" onClick={() => onSetShowAddItemRow('')}><i class="bi bi-x-lg"></i></button>
                </div>
                <input type="hidden" name="group" value={group} />
            </form>
        )
    }

    function BudgetItemRow({category, planned, actual, left, id, onEditExpenseClick}) {
        return ( 
            <li key={id} data-cy="expenseItem" className="">
                <div className='row g-0 ps-2 pe-2 align-items-center'>
                    <span data-cy="description" className="col-5 text-capitalize">{category}</span>
                    <span data-cy="amount" className="col-2">${planned}</span>
                    <span data-cy="amount" className="col-2">${actual}</span>
                    <span data-cy="amount" className="col-2">${left}</span>
                    <div className="dropdown text-end col-1">
                        <button class="btn btn-sm" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="bi bi-three-dots-vertical"></i>
                        </button>
                        <ul class="dropdown-menu">
                            <li onClick={() => onDeleteBudgetItem(id)}><button className="dropdown-item">Delete</button></li>
                            <li><button className="dropdown-item" data-bs-toggle="modal" data-bs-target={`#editBudgetItemModal${id}`}>Edit</button></li>
                        </ul>
                    </div>
                    <EditBudgetItemModal id={id} />
                </div> 
            </li>  
        )
    }

    function EditBudgetItemModal({id}) {
        const budgetItem = budgetItems.filter((item) => item.id == id)[0];
        console.log(budgetItem);
        const options = []
        categories.forEach(category => {
            if (category.id == budgetItem.categoryId) {
                options.push(
                    <Option 
                        key={category.id} 
                        id={category.id}
                        name={category.name}
                        isSelected={true} />)
            } else {
                options.push(
                    <Option 
                        key={category.id} 
                        id={category.id}
                        name={category.name}
                        isSelected={false} />)
            }
        });

        return (
            <div id={`editBudgetItemModal${id}`} class="modal" tabindex="-1">
                <div class="modal-dialog modal-sm">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Edit item</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={onUpdateBudgetItem}>
                        <div class="modal-body"> 
                            <select name="category" class="form-select form-select-lg mb-3" aria-label="Default select example" >
                                {options}
                            </select>
                            <input name="amount" class="form-control form-control-lg" type="number" placeholder="amount" aria-label="amount form" defaultValue={budgetItem.amount} />
                            <input type="hidden" name="id" value={id} />
                        </div>  
                        <div class="modal-footer d-flex">
                            <button type="button" class="btn btn-outline-primary btn-lg" data-bs-dismiss="modal">Close</button>
                            <button data-cy="saveBtn" type="submit" class="btn btn-primary btn-lg" data-bs-dismiss="modal">Save</button>
                        </div>
                        </form>
                    </div>
                </div>
            </div>   
          
        )
    }

    return (
        <div>
            <BudgetWrapper budgetItems={budgetItems} />
            
        </div>   
 
    )
}