import { useState } from 'react';
import BudgetSave from '@/components/BudgetSave';
import BudgetEdit from '../components/BudgetEdit';
import ExpenseList from '../components/ExpenseList';
import CreateExpenseModal from '../components/CreateExpenseModal';
import { v4 as uuidv4 } from 'uuid';
import React, { Component } from 'react';
import Script from 'next/script';

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      remaining: 0,
      budget: 0,
      categories: [],
      expenses: [],
      expenseCategory: 0,
      expenseDescription: '',
      expenseAmount: 0,
      canSave: false,
      budgetSaveMode: false
    }

    this.handlebudgetChange = this.handlebudgetChange.bind(this);
    this.handleDescriptionChange = this.handleDescriptionChange.bind(this);
    this.handleExpenseChange = this.handleExpenseChange.bind(this);
    this.getRemaining = this.getRemaining.bind(this);
    this.handleClickAdd = this.handleClickAdd.bind(this);
    this.handleClickRemove = this.handleClickRemove.bind(this);
    this.updateRemaining = this.updateRemaining.bind(this);

    this.handleSaveExpense = this.handleSaveExpense.bind(this);
    this.handleExpenseDescriptionChange = this.handleExpenseDescriptionChange.bind(this);
    this.handleExpenseAmountChange = this.handleExpenseAmountChange.bind(this);
    this.toggleBudgetMode = this.toggleBudgetMode.bind(this);
  }

  componentDidMount() {
    //this.setState({expenses: [{id: uuidv4(), description: '', amount: ''}]})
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

    for(let expense of this.state.expenses) {
      if (!isNaN(expense.amount)) {
        totalExpenses += expense.amount;
      }
    }

    let totalRemaining = budget - totalExpenses;
    return totalRemaining;
  }

  updateRemaining(expenses) {
    let totalExpenses = 0;

    for(let expense of expenses) {
      totalExpenses += expense.amount;
    }

    let totalRemaining = this.state.budget - totalExpenses;
    console.log('total remaining: ' + totalRemaining);
    this.setState({remaining: totalRemaining});
  }

  

  handleClickAdd(e) {
    e.preventDefault();
    let expense = {
      id: uuidv4(),
      description: '',
      amount: ''
    }

    let expensesCopy = []
    for (let expense of this.state.expenses) {
      expensesCopy.push({...expense});
    }
    expensesCopy.push(expense);
    this.setState({expenses: expensesCopy});
  }

  handleClickRemove(e) {
    e.preventDefault();
    let id = e.target.attributes['data-id'].value
    let expensesCopy = [];
    for (let expense of this.state.expenses) {
      if (expense.id !== id) {
        expensesCopy.push({...expense});
      }
      
    }
   
    this.setState({expenses: expensesCopy});
    this.updateRemaining(expensesCopy);
  }



  handleSaveExpense() {
    //create an object that has the id, description, amount and category
    // and add it to list of expenses
    // add category to list of categories if not present
    //update remaining budget amount
    //clear the state of category, description and amount
  }

  handleExpenseDescriptionChange(e) {
    this.setState({expenseDescription: e.target.value});
  }

  handleExpenseAmountChange(e) {
    this.setState({expenseAmount: parseInt(e.target.value)});
  }

  //updated code below
  
  toggleBudgetMode() {
    this.setState({budgetSaveMode: !this.state.budgetSaveMode});
  }


  handlebudgetChange(e) {
    let budget = e.target.value;
    if (budget === '') {
      this.setState({budget: budget});
      this.setState({remaining: this.getRemaining(0)});
    } else {
      this.setState({budget: parseInt(budget)});
      this.setState({remaining: this.getRemaining(budget)});
    }
    
  }
  render() {
    return (
      <div>
       
        <section className='container-sm'>
          <h2 className='text-center fw-bold display-5 m-5'>$ {this.state.remaining}</h2>
          {this.state.budgetSaveMode ?
          <BudgetSave 
            value={this.state.budget}
            onClick={this.toggleBudgetMode} />
          :
          <BudgetEdit 
            value={this.state.budget}
            onChange={this.handlebudgetChange}
            onClick={this.toggleBudgetMode} />
          }
          <h4 className='text-uppercase fw-bold'>Expenses</h4>
          <ExpenseList 
            expenses={this.state.expenses} 
            handleDescriptionChange={this.handleDescriptionChange}
            handleExpenseChange={this.handleExpenseChange}
            onClick={this.handleClickRemove} />
          <button type="button" class="btn btn-primary btn-xl fw-bold text-uppercase" data-bs-toggle="modal" data-bs-target="#createExpenseModal">Add Expense</button>
        </section>
        <CreateExpenseModal 
          incomplete={this.state.canSave}
          onClick={this.handleSaveExpense}
          onExpenseDescriptionChange={this.handleExpenseDescriptionChange}
          onExpenseAmountChange={this.handleExpenseAmountChange} />
        <Script src="js/bootstrap.bundle.min.js"/>
      </div>
    )
  }
}