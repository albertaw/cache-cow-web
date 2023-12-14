import { useState } from 'react';
import BudgetItem from '@/components/BudgetItem';
import BudgetEdit from '../components/BudgetEdit';
import ExpenseCategoryList from '@/components/ExpenseCategoryList';
import ExpenseModal from '../components/ExpenseModal';
import { v4 as uuidv4 } from 'uuid';
import React, { Component } from 'react';
import Plot from 'react-plotly.js';

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      budgetId: uuidv4(),
      remaining: 0,
      budgetAmount: '',
      budgetSaveMode: false,
      //categories: [{id: '0', description: 'Bills and Utilities'}, {id: '1', description: 'Food'}],
      budget: [],
      expenseId: '',
      expenseCategory: '0',
      expenseCategoryText: 'Bills and Utilities',
      expenseDescription: '',
      expenseAmount: '',
      disableSaveExpense: true
    }

    this.handlebudgetChange = this.handlebudgetChange.bind(this);
    this.handleDescriptionChange = this.handleDescriptionChange.bind(this);
    this.handleExpenseChange = this.handleExpenseChange.bind(this);
    this.getRemaining = this.getRemaining.bind(this);
    this.handleAddClick = this.handleAddClick.bind(this);
    this.handleDeleteExpense = this.handleDeleteExpense.bind(this);
    this.updateRemaining = this.updateRemaining.bind(this);
    this.handleEditClick = this.handleEditClick.bind(this);
    this.handleEditExpense = this.handleEditExpense.bind(this);
    this.handleSaveExpense = this.handleSaveExpense.bind(this);
    this.handleExpenseDescriptionChange = this.handleExpenseDescriptionChange.bind(this);
    this.handleExpenseAmountChange = this.handleExpenseAmountChange.bind(this);
    this.handleCategoryChange = this.handleCategoryChange.bind(this);
    this.toggleBudgetMode = this.toggleBudgetMode.bind(this);
    //this.handleEditExpense = this.handleEditExpense.bind(this);
  }

  componentDidMount() {
    // let budget = [
    //   {
    //     id: uuidv4(),
    //     budgetId: uuidv4(),
    //     categoryId: '0',
    //     category: 'Bills and Utilities', //??? can this be pulled  from a category object
    //     expenses:[{id: uuidv4(), description: 'Rent', amount: 2000},{id: uuidv4(), description: 'Lights', amount: 100}]
    //   },
    //   {
    //     id: uuidv4(),
    //     budgetId: uuidv4(),
    //     categoryId: '1',
    //     category: 'Food', //??? can this be pulled  from a category object
    //     expenses:[{id: uuidv4(), description: 'Groceries', amount: 300}]
    //   }
    // ]

    let budget = [
      {
        id: '1',
        budgetId: 123,
        categoryId: '0',
        category: 'Bills and Utilities',
        description: 'Rent', 
        amount: 2000
      },
      {
        id: '2', 
        budgetId: 123,
        categoryId: '0',
        category: 'Bills and Utilities',
        description: 'Lights', 
        amount: 100
      },
      {
        id: '3',
        budgetId: 123,
        categoryId: '1',
        category: 'Food', //??? can this be pulled  from a category object
        description: 'Groceries', 
        amount: 300
      }
    ]
    
    //this.setState({budget: budget});
  }


 handleDescriptionChange(e){
    const expensesCopy = this.state.expenses.map(expense => {
      if (expense.id === e.target.attributes['data-id'].value) {
       return {
        ...expense,
        description: e.target.value,
       };
      } else {
        return expense;
      }
    });

    this.setState({expenses: expensesCopy});

  }

  handleExpenseChange(e) {
 
    let id = e.target.attributes['data-id'].value
    let expensesCopy = [];
    for (let expense of this.state.expenses) {
      if (expense.id == id) {
        let amount = e.target.value === '' ? '' : parseInt(e.target.value)
        expensesCopy.push({...expense, amount: amount});
      } else {
        expensesCopy.push({...expense});
      }
      
    }
    
    this.setState({expenses: expensesCopy});
    this.updateRemaining(expensesCopy);
  }

  getRemaining(budget) {
    let totalExpenses = 0;

    for(let expense of this.state.budget) {
      //if (!isNaN(expense.amount)) {
        totalExpenses += expense.amount;
      //}
    }

    let totalRemaining = budget - totalExpenses;
    return totalRemaining;
  }

  //updated code below
  updateRemaining(expenses) {
    let totalExpenses = 0;

    for(let expense of expenses) {
      totalExpenses += expense.amount;
    }

    let totalRemaining = this.state.budgetAmount - totalExpenses;
    //console.log('total remaining: ' + totalRemaining);
    this.setState({remaining: totalRemaining});
  }

  toggleBudgetMode() {
    this.setState({budgetSaveMode: !this.state.budgetSaveMode});
  }


  handlebudgetChange(e) {
    let budget = e.target.value;
    if (budget === '') {
      this.setState({budgetAmount: budget});
      this.setState({remaining: this.getRemaining(0)});
    } else {
      this.setState({budgetAmount: parseInt(budget)});
      this.setState({remaining: this.getRemaining(budget)});
    }
    
  }

  //the following 3 functions can be 1 generic function
  handleCategoryChange(e) {
    const select = document.getElementById('selectCategory');
    const text = select.options[e.target.value].text;
    console.log(text);
    this.setState({expenseCategoryText: text});
    this.setState({expenseCategory: e.target.value});
  }

  handleExpenseDescriptionChange(e) {
    const description = e.target.value;
    this.setState({expenseDescription: description});

    if (description == '' || this.state.expenseAmount == '' || this.state.expenseAmount <= 0) {
      this.setState({disableSaveExpense: true});
    } else {
      this.setState({disableSaveExpense: false});
    }

   
  }

  handleExpenseAmountChange(e) {
    const amount = e.target.value;
    this.setState({expenseAmount: parseInt(amount)});

    if (this.state.expenseDescription == '' || amount == '' || parseInt(amount) <= 0) {
      this.setState({disableSaveExpense: true});
    } else {
      this.setState({disableSaveExpense: false});
    }
  }
  
    
  handleAddClick() {
    //clear the state of category, description and amount?
    this.setState({expenseCategory: '0'});
    this.setState({expenseCategoryText: 'Bills and Utilities'});
    this.setState({expenseDescription: ''});
    this.setState({expenseAmount: ''});
  }

  
  handleSaveExpense() {
    const categoryId = this.state.expenseCategory;
    const categoryText = this.state.expenseCategoryText;
    const description = this.state.expenseDescription;
    const amount = this.state.expenseAmount;
    
    const expense = {
      id: uuidv4(),
      budgetId: this.state.budgetId,
      categoryId: categoryId,
      category: categoryText,
      description: description,
      amount: amount
    }

    // add the expense object with all of the information in the budget 
    const budget = [...this.state.budget, expense];
    this.setState({budget: budget});
    //update remaining budget amount
    this.updateRemaining(budget);
    //clear the state of category, description and amount?
    this.setState({expenseCategory: '0'});
    this.setState({expenseCategoryText: 'Bills and Utilities'});
    this.setState({expenseDescription: ''});
    this.setState({expenseAmount: ''});
      
  }

  handleEditClick(e) {
    const id = e.currentTarget.getAttribute('data-id');
    const expense = this.state.budget.find(expense => expense.id == id);
    console.log(expense);
  
    //prefill values
    this.setState({expenseId: id});
    this.setState({expenseCategory: expense.categoryId});
    this.setState({expenseCategoryText: expense.category});
    this.setState({expenseDescription: expense.description});
    this.setState({expenseAmount: expense.amount});
  
  }

  handleEditExpense(e) {
    const categoryId = this.state.expenseCategory;
    const categoryDescription = this.state.expenseCategoryText;
    const description = this.state.expenseDescription;
    const amount = this.state.expenseAmount;
    
    const id = this.state.expenseId;
    console.log('id',id);
    const budgetCopy = this.state.budget.map(expense => {
      if (expense.id == id) {
        return {
          ...expense,
          categoryId: categoryId,
          category: categoryDescription,
          description: description,
          amount: amount
        }
      } else {
        return expense;
      }
    });
    this.setState({budget: budgetCopy});
    this.updateRemaining(budgetCopy);
  }

  handleDeleteExpense(e) {
    const id = e.currentTarget.getAttribute('data-id');
    console.log(id);
    let budgetCopy = [];
    for (let expense of this.state.budget) {
      if (expense.id !== id) {
        budgetCopy.push({...expense});
      }
      
    }
   
    this.setState({budget: budgetCopy});
    this.updateRemaining(budgetCopy);
  }

  

  render() {
    return (
      <div className='container-lg'>
        <div class="row">
          <section className='col-md-6'>
            <p id="remaining" className='text-center fw-bold display-5 m-5'>$ {this.state.remaining}</p>
            {this.state.budgetSaveMode ?
            <BudgetItem 
              value={this.state.budgetAmount}
              onClick={this.toggleBudgetMode} />
            :
            <BudgetEdit 
              value={this.state.budgetAmount}
              onChange={this.handlebudgetChange}
              onClick={this.toggleBudgetMode} />
            }
            <div className="row align-items-center mb-3 g-0">
              <div className='col'>
                <span className='text-uppercase fw-bold fs-4'>Expenses</span>
              </div>
              <div className='col'>
              <button type="button" id="btnAddExpense" class="btn btn-primary btn-lg fw-bold text-uppercase float-end" data-bs-toggle="modal" data-bs-target="#createExpenseModal" onClick={this.handleAddClick}>Add Expense</button>
              </div>
            </div>
          
            <div className='row g-0'>
              <ExpenseCategoryList 
                budget={this.state.budget}
                onEdit={this.handleEditClick}
                onDelete={this.handleDeleteExpense} />
            </div>
          </section>
          <section className='col-md-6 text-center'>
            <Plot
              data={[
                {
                  labels: ['Recurring Bills', 'Entertainment', 'Food', 'Debt', 'Savings'],
                  values: [2000, 200, 500, 300, 1000],
                  type: 'pie',
                  hole: .4,
                  marker: {
                      colors: ['#4527A0', '#B388FF', '#7C4DFF', '#673AB7', '#6200EA']
                  },
                  textfont: {
                    color: '#ffffff'
                  },
                  hoverlabel: {font: {color: '#ffffff'}}
                }
              ]}
             
              layout={
                {
                  showlegend: false,
                  width: 450,
                  height: 450,
                  margin: {
                    b: 0,
                    l: 0,
                    r: 0
                  }
                }
              }
              />
          </section>
        </div>
          <ExpenseModal
            id='editExpenseModal' //needs to be different
            title='Edit expense'
            categoryId={this.state.expenseCategory}
            description={this.state.expenseDescription}
            amount={this.state.expenseAmount}
            incomplete={this.state.canSave}
            onSave={this.handleEditExpense} //needs to be different
            onCategoryChange={this.handleCategoryChange}
            onExpenseDescriptionChange={this.handleExpenseDescriptionChange}
            onExpenseAmountChange={this.handleExpenseAmountChange}
            disabled={this.state.disableSaveExpense}
            />
          <ExpenseModal 
            id='createExpenseModal'
            title='Create expense'
            categoryId={this.state.expenseCategory}
            description={this.state.expenseDescription}
            amount={this.state.expenseAmount}
            incomplete={this.state.canSave}
            onSave={this.handleSaveExpense}
            onCategoryChange={this.handleCategoryChange}
            onExpenseDescriptionChange={this.handleExpenseDescriptionChange}
            onExpenseAmountChange={this.handleExpenseAmountChange}
            disabled={this.state.disableSaveExpense}
             />
         
        
       </div>
    )
  }
}