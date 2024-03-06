import {useEffect, useState } from 'react';
import BudgetTable from "./BudgetTable";
import AddCategoryModal from './AddCategoryModal';
import { v4 as uuidv4 } from 'uuid';

export default function BudgetCalculator() {
    const items = [
      {
        id: uuidv4(),
        budgetId: 'a',
        amount: 5000,
        date: '01-01-2024',
        group: 'income',
        categoryId: 'category0',
        categoryName: 'Employment',
        categoryType: 'income',
        isPlanned: true
      },
      {
        id: uuidv4(), 
        budgetId: 'a',
        amount: 2500, 
        date: '01-15-2024',
        group: 'income',
        categoryId: 'category0',
        categoryName: 'Employment',
        categoryType: 'income',
        isPlanned: false
      },
      {
        id: uuidv4(),
        budgetId: 'a',
        amount: 2000,
        date: '01-01-2024',
        group: 'expenses',
        categoryId: 'category4',
        categoryName: 'Rent',
        categoryType: 'expense',
        isPlanned: true
      },
      {
        id: uuidv4(),
        budgetId: 'a',
        amount: 300,
        date: '01-01-2024',
        group: 'expenses',
        categoryId: 'category5',
        categoryName: 'Utilities',
        categoryType: 'expense',
        isPlanned: true
      },
      {
        id: uuidv4(),
        budgetId: 'a',
        amount: 500,
        date: '01-01-2024',
        group: 'expenses',
        categoryId: 'category3',
        categoryName: 'Food',
        categoryType: 'expense',
        isPlanned: true
      },
      {
        id: uuidv4(),
        budgetId: 'a',
        amount: 1000,
        date: '01-01-2024',
        group: 'savings',
        categoryId: 'category7',
        categoryName: 'Emergency fund',
        categoryType: 'expense',
        isPlanned: true
      },
    ];

    const budgetCategories = [
      {
        id: 'category0',
        name: 'Employment',
        type: 'income'
      },
      {
        id: 'category1',
        name: 'Investments',
        type: 'income'
      },
      {
        id: 'category2',
        name: 'Transportation',
        type: 'expense'
      },
      {
        id: 'category3',
        name: 'Food',
        type: 'expense'
      },
      {
        id: 'category4',
        name: 'Rent',
        type: 'expense'
      },
      {
        id: 'category5',
        name: 'Utilities',
        type: 'expense'
      },{
        id: 'category6',
        name: 'Entertainment',
        type: 'expense'
      },
      {
        id: 'category7',
        name: 'Emergency fund',
        type: 'expense'
      },
      {
        id: 'category8',
        name: 'Retirement',
        type: 'expense'
      },
      {
        id: 'category9',
        name: 'Home',
        type: 'expense'
      },
      {
        id: 'category10',
        name: 'Vacation',
        type: 'expense'
      }
    ];

    const [budgetItems, setBudgetItems] = useState(items); 
    const [showAddItemRow, setShowAddItemRow] = useState('');


    const expenseTotal = budgetItems.filter((item) => item.categoryType != 'income' && item.isPlanned)
    .reduce((sum, item) => sum + item.amount, 0)

    const incomeTotal = budgetItems.filter((item) => item.categoryType == 'income' && item.isPlanned)
      .reduce((sum, item) => sum + item.amount, 0);

    const remaining = incomeTotal - expenseTotal;

    function createBudgetItem(e) {
      e.preventDefault();
      const form = new FormData(e.currentTarget);
      const categoryId = form.get('category');
      const amount = form.get('amount')
      const group = form.get('group');
      const category = budgetCategories.find((category)=> category.id == categoryId);
      
      const budgetItem = {
        id: uuidv4(),
        budgetId: 'a',
        amount: parseFloat(amount),
        date: new Date(),
        group: group,
        categoryId: category.id,
        categoryName: category.name,
        categoryType: category.type,
        isPlanned: true
      }

      console.log(budgetItem);
      const items = [...budgetItems, budgetItem];
      setBudgetItems(items);
      setShowAddItemRow('')
  }

  function updateBudgetItem(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const categoryId = form.get('category');
    const amount = parseFloat(form.get('amount'));
    const id = form.get('id');
    const category = budgetCategories.find((category)=> category.id == categoryId);
    const items = budgetItems.map(item => {
      if (item.id === id) {
        return {...item, 
          categoryId: categoryId, 
          categoryName: category.name, 
          categoryType: category.type, 
          amount: amount};
      } else {
        return item;
      }
    });
    setBudgetItems(items);
  }

  function deleteBudgetItem(id) {
    const items = budgetItems.filter(item => item.id != id);
    setBudgetItems(items);
  }

    return (
        <div className="container-fluid">
          <div className='row mt-3'>
            <div className="col-lg-6">

                <div className="sticky-top bg-white">
                  <p className="fs-4 fw-bold text-center mb-0">${remaining}</p>
                  <p className="text-center">Remaining to allocate</p>
                  <div className="row g-0 ps-2 pt-3 pb-3 bg-primary-subtle">
                    <span className="col-5 fw-bold">Category</span>
                    <span className="col-2 fw-bold">Budget</span>
                    <span className="col-2 fw-bold">Actual</span>
                    <span className="col-2 fw-bold">Remaining</span>
                  </div>
                </div>

            
              <BudgetTable 
                budgetItems={budgetItems}
                categories={budgetCategories}
                showAddItemRow={showAddItemRow}
                onSetShowAddItemRow={setShowAddItemRow}
                onCreateBudgetItem={createBudgetItem}
                onDeleteBudgetItem={deleteBudgetItem}
                onUpdateBudgetItem={updateBudgetItem}
                />
            </div>

            <div className="col-lg-6">
              Graph goes here
            </div>
          </div>
         
        </div>
    )
}