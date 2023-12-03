import { useState } from 'react';
import IncomeItem from '../components/IncomeItem';
import ExpenseList from '../components/ExpenseList';
import { v4 as uuidv4 } from 'uuid';
import React, { Component } from 'react';

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      remaining: 0,
      income: 0,
      expenses: [
        {id: uuidv4(), description: '', amount: 0}]
    }

    this.handleIncomeChange = this.handleIncomeChange.bind(this);
    this.handleDescriptionChange = this.handleDescriptionChange.bind(this);
    this.handleExpenseChange = this.handleExpenseChange.bind(this);
    this.getRemaining = this.getRemaining.bind(this);
    this.handleClickAdd = this.handleClickAdd.bind(this);
    this.handleClickRemove = this.handleClickRemove.bind(this);
    this.updateRemaining = this.updateRemaining.bind(this);
  }


  // const [remaining, setRemaining] = useState(0);
  // const [amount, setAmount] = useState(0);
  // const [expenses, setExpenses] = useState([{id: '0', description: 'Rent', amount: 1500}]);

  handleIncomeChange(e) {
    //setAmount(e.target.value);
    let income = e.target.value === '' ? 0 : parseInt(e.target.value)
    this.setState({income: income});
    let a = this.getRemaining(income);
    //setRemaining(a);
    this.setState({remaining: a});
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
    console.log(e.target.attributes['data-id']);
    console.log(this.state.expenses);

  }

  handleExpenseChange(e) {
    // let expensesCopy = [...expenses];
    // let index = expensesCopy.findIndex(expense => expense.id = 0)
    // expensesCopy[index].amount = e.target.value;
    // setExpenses(expensesCopy);
    
    // const expensesCopy = this.state.expenses.map(expense => {
    //   if (expense.id == e.target.attributes['data-id'].value) {
    //    return {
    //     ...expense,
    //     amount: e.target.value,
    //    };
    //   } else {
    //     return expense;
    //   }
    // })
 
    let id = e.target.attributes['data-id'].value
    let expensesCopy = [];
    for (let expense of this.state.expenses) {
      if (expense.id == id) {
        let amount = e.target.value === '' ? 0 : parseInt(e.target.value)
        expensesCopy.push({...expense, amount: amount});
      } else {
        expensesCopy.push({...expense});
      }
      
    }
    
    this.setState({expenses: expensesCopy});
    this.updateRemaining(expensesCopy);
    //console.log(e.target.attributes['data-id']);
    console.log(this.state.expenses);
  }

  getRemaining(income) {
    let totalExpenses = 0;

    for(let expense of this.state.expenses) {
      totalExpenses += expense.amount;
    }

    let totalRemaining = income - totalExpenses;
    return totalRemaining;
  }

  updateRemaining(expenses) {
    let totalExpenses = 0;

    for(let expense of expenses) {
      totalExpenses += expense.amount;
    }

    let totalRemaining = this.state.income - totalExpenses;
    console.log('total remaining: ' + totalRemaining);
    this.setState({remaining: totalRemaining});
  }

  handleClickAdd(e) {
    e.preventDefault();
    let expense = {
      id: uuidv4(),
      description: '',
      amount: 0
    }

    let expensesCopy = []
    for (let expense of this.state.expenses) {
      expensesCopy.push({...expense});
    }
    expensesCopy.push(expense);
    this.setState({expenses: expensesCopy});
    console.log(expensesCopy);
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
    //expensesCopy.filter(expense => expense.id != e.target.attributes['data-id']);
    this.setState({expenses: expensesCopy});
    this.updateRemaining(expensesCopy);
    //console.log(id, this.state.expenses);
  }

  render() {
    return (
      <div>
        <section className='container-sm'>
          <h2 className='text-center fw-bold display-5 m-5'>$ {this.state.remaining}</h2>
          <IncomeItem 
            value={this.state.income}
            onChange={this.handleIncomeChange} />
          <h4 className='text-uppercase fw-bold'>Expenses</h4>
          <ExpenseList 
            expenses={this.state.expenses} 
            handleDescriptionChange={this.handleDescriptionChange}
            handleExpenseChange={this.handleExpenseChange}
            onClick={this.handleClickRemove} />
          <button type="button" class="btn btn-primary btn-lg fw-bold text-uppercase" onClick={this.handleClickAdd}>Add Expense</button>
        </section>
      </div>
    )
  }
}