import {useState } from 'react';
import { BudgetTable } from "./BudgetTable";

export default function BudgetCalculator() {
    const budget = [
      {
        id: '0',
        userId: 'a',
        amount: 5000,
        date: '01-01-2024',
        categoryId: 'category0',
        categoryName: 'Employment',
        categoryType: 'income',
        tracked:[{id: '1', amount: 2500, details: "Work", date: '01-15-2024'}]
      },
      {
        id: '1',
        userId: 'a',
        amount: 2000,
        date: '01-01-2024',
        categoryId: 'category1',
        categoryName: 'Rent',
        categoryType: 'expense',
        tracked:[]
      },
      {
        id: '2',
        userId: 'a',
        amount: 300,
        date: '01-01-2024',
        categoryId: 'category2',
        categoryName: 'Electric',
        categoryType: 'expense',
        tracked:[]
      },
      {
        id: '3',
        userId: 'a',
        amount: 500,
        date: '01-01-2024',
        categoryId: 'category3',
        categoryName: 'Food',
        categoryType: 'expense',
        tracked:[]
      },
      {
        id: '4',
        userId: 'a',
        amount: 1000,
        date: '01-01-2024',
        categoryId: 'category4',
        categoryName: 'Emergency fund',
        categoryType: 'savings',
        tracked:[]
      },
    ];

    const [expenses, setExpenses] = useState(budget);

    const expenseTotal = expenses.filter((item) => item.categoryType != 'income')
    .reduce((sum, item) => sum + item.amount, 0)

    const incomeTotal = expenses.filter((item) => item.categoryType == 'income')
      .reduce((sum, item) => sum + item.amount, 0);

    const remaining = incomeTotal - expenseTotal;

    return (
        <div className="container-fluid">
          <div className='row'>
            <div className="col-md-6">

                <div className="row mt-3 g-0 sticky-top bg-white">
                  <p className="col-12 fs-5 fw-bold">Remaining to allocate: <span>${remaining}</span></p>
                  <span className="col-5 fw-bold">Category</span>
                  <span className="col-2 fw-bold text-end">Planned</span>
                  <span className="col-2 fw-bold text-end">Actual</span>
                  <span className="col-2 fw-bold text-end">Left</span>
                </div>

            <div className="row">
              <BudgetTable expenses={expenses}/>
              </div>
            </div>

            <div className="col-md-6">
              Graph goes here
            </div>
          </div>
        </div>
    )
}