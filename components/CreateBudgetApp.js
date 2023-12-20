import {useState } from 'react';
import dynamic from "next/dynamic";
const Plot = dynamic(() => import("react-plotly.js"), { ssr: false, })
import BudgetEdit from './BudgetEdit';
import BudgetItem from './BudgetItem';

function BudgetItemRow(props) {
    return ( 
        <li key={props.id} data-cy="expenseItem">
            <div className='row mb-3 g-0 align-items-center'>
                <div className='col-6'>
                    <span data-cy="description" className="fs-5 text-capitalize">{props.description}</span>
                </div>
                <div className='col-4'>
                    <span data-cy="amount" className="fs-5">$ {props.amount}</span>
                </div>
                <div className='col-1'>
                    <button type="button" className="btn btn-lg" data-id={props.id} data-cy="editExpenseBtn" onClick={props.onEditExpenseClick} data-bs-toggle="modal" data-bs-target="#editExpenseModal"> 
                        <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512"><path d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"/></svg>
                    </button> 
                </div>
                <div className="col-1">
                    <button type="button" data-id={props.id} data-cy="deleteExpenseBtn" className="btn btn-lg" onClick={props.onDeleteExpenseClick}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="16" width="12" viewBox="0 0 384 512"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg>
                    </button>  
                </div>
            
            </div> 
        </li>  
    )
}

function BudgetCategoryRow(props) {
    return (
        <div class="accordion-item">
            <h2 class="accordion-header">
                <button data-cy="categoryHeader" class="accordion-button fs-4" type="button" data-bs-toggle="collapse" data-bs-target={'#category'+props.categoryId} aria-expanded="false" aria-controls="flush-collapseOne">
                    {props.category}
                </button>
            </h2>
            <div id={'category'+props.categoryId} class="accordion-collapse collapse show">
                <div class="accordion-body">
                    <ul className="list-unstyled">{props.items}</ul>
                </div>
            </div>
        </div>
    )
}


function BudgetTable(props) {
    //transform the budget into an array of objects
    //that have a categoryId, category, and expenses 
    //for that category
    function groupBy(expenses) {
        let categorizedBudget = {};
        for (let i = 0; i < expenses.length; i++) {
          const categoryId = expenses[i].categoryId;
          if (categoryId in categorizedBudget) {
            categorizedBudget[categoryId].expenses.push(expenses[i]);
          } else {
            categorizedBudget[categoryId] = {
              categoryId: expenses[i].categoryId,
              category: expenses[i].category,
              expenses: [expenses[i]]
            }
          }
        }
      
        return categorizedBudget;
    }

    const groupings = Object.values(groupBy(props.items));

    const categoryRows = groupings.map(item => {

        const itemRows = item.expenses.map(expense => {
            return <BudgetItemRow
                key={expense.id}
                id={expense.id}
                description={expense.description}
                amount={expense.amount}
                onEditExpenseClick={props.onEditExpenseClick}
                onDeleteExpenseClick={props.onDeleteExpenseClick}
                />
        });

        return <BudgetCategoryRow
            key={item.categoriyId}
            categoryId={item.categoryId}
            category={item.category}    
            items={itemRows}
            //onEdit={props.onEdit}
            //onDelete={props.onDelete} 
            />

     });

    return (
        <div className="accordion accordion-flush" id="accordionFlushExample">
            {categoryRows}
        </div>
    )
}

function BudgetAmount({
    budgetAmount, 
    canEditBudgetAmount, 
    onBudgetAmountChange, 
    onToggleBudgetAmount
}) {
    
    return (
        <div>
        {canEditBudgetAmount ?
            <BudgetEdit 
                amount={budgetAmount}
                onChange={onBudgetAmountChange}
                onClick={() => onToggleBudgetAmount(!canEditBudgetAmount)} 
            />
            :
            
            <BudgetItem 
                amount={budgetAmount}
                onClick={() => onToggleBudgetAmount(!canEditBudgetAmount)} 
           />
        }
        </div>
    )
}

function BudgetAddBtn() {
    return (
        <div className="row align-items-center mb-3 g-0">
            <div className='col'>
                <span className='text-uppercase fw-bold fs-4'>Expenses</span>
            </div>
            <div className='col'>
                <button type="button" id="btnAddExpense" class="btn btn-primary btn-lg fw-bold text-uppercase float-end" data-bs-toggle="modal" data-bs-target="#createExpenseModal">Add Expense</button>
            </div>
        </div>
    )
}

function CreatBudgetTable(props) {
    function getColor() {
        const green = '#09af00';
        const red = '#D50000';
        const black = '#000000';
        const amount = props.remaining;

        if (amount < 0) return red;
        //else if (amount > 0) return green;
        else return black;
    }
    const remainingFormatted = props.remaining.toLocaleString('en', {useGrouping:true});
    return (
        <div className='col-md-6'>
        
            <p id="remaining" className='text-center mb-5' style={{color:getColor()}}><span className='display-5  me-2'>${remainingFormatted}</span> remaining</p>

            <BudgetAmount 
                budgetAmount={props.budgetAmount}
                canEditBudgetAmount={props.canEditBudgetAmount}
                onBudgetAmountChange={props.onBudgetAmountChange}
                onToggleBudgetAmount={props.onToggleBudgetAmount}
                />
            <BudgetAddBtn />
            <BudgetTable 
                items={props.items}
                onEditExpenseClick={props.onEditExpenseClick} 
                onDeleteExpenseClick={props.onDeleteExpenseClick}
                />
        </div>
    )
}

function BudgetGraph({categories, categoryTotals}) {
    return (
        <div className='col-md-6 text-center'>
            <Plot
              data={[
                {
                  labels: categories,
                  values: categoryTotals,
                  type: 'pie',
                  hole: .4,
                  marker: {
                      colors: ['#512DA8', '#6200EA', '#651FFF', '#7C4DFF', '#7E57C2']
                  },
                  textfont: {
                    color: '#ffffff'
                  },
                  hoverlabel: {font: {color: '#ffffff'}}
                }
              ]}
             
              layout={
                {
                  title: {
                    text: 'Spending by Category',
                    font: {
                        family: 'Helvetica',
                        color: 'black'
                    },
                    x: .48,
                  
                   
                  },
                  showlegend: false,
                  width: 450,
                  height: 450,
                  margin: {
                   
                  }
                }
              }
              />
        </div>
    )
}

export default function CreateBudgetApp({
    expenses, 
    remaining, 
    budgetAmount, 
    onBudgetAmountChange,
    onEditExpenseClick,
    onDeleteExpenseClick
}) {
    
    function getCategoryTotals(items) {
        let result = {};
        for (let item of items) {
            if (item.category in result) {
                result[item.category] += item.amount;
            } else {
                result[item.category] = item.amount;
                
            }
        }
        return result;
    }

    const categoriesAndTotals = getCategoryTotals(expenses);
    const categories = Object.keys(categoriesAndTotals).length === 0 ? ['Spending']: Object.keys(categoriesAndTotals);
    const categoryTotals = Object.keys(categoriesAndTotals).length === 0 ? [100] : Object.values(categoriesAndTotals);
    
    const [canEditBudgetAmount, setCanEditBudgetAmount] = useState(true);
    
    return (
        <div className="row">
            <CreatBudgetTable 
                remaining={remaining}
                budgetAmount={budgetAmount}
                canEditBudgetAmount={canEditBudgetAmount}
                items={expenses}
                onBudgetAmountChange={onBudgetAmountChange}
                onToggleBudgetAmount={setCanEditBudgetAmount}
                onEditExpenseClick={onEditExpenseClick}
                onDeleteExpenseClick={onDeleteExpenseClick}
            />
            <BudgetGraph
                categories={categories}
                categoryTotals={categoryTotals}
            />
        </div>
    )
}