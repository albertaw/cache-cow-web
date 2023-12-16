import { useState } from 'react';
import ExpenseModal from '../components/ExpenseModal';
import { v4 as uuidv4 } from 'uuid';
import CreateBudgetApp from '../components/CreateBudgetApp';

export default function Home() {
  let budget = [
    {
      id: '1',
      budgetId: 123,
      categoryId: '0',
      category: 'Recurring Bills',
      description: 'Rent', 
      amount: 2000
    },
    {
      id: '2', 
      budgetId: 123,
      categoryId: '0',
      category: 'Recurring Bills',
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
  ];

  const [budgetId, setBudgetId] = useState(uuidv4());
  const [remaining, setRemaining] = useState(0);
  const [budgetAmount, setBudgetAmount] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [currentExpenseId, setCurrentExpenseId] = useState('');
  const [currentCategoryId, setCurrentCategoryId] = useState('0');
  const [currentCategory, setCurrentCategory] = useState('Recurring Bills')
  const [currentDescription, setCurrentDescription] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [isSaveDisabled, setIsSaveDisabled] = useState(true);


  function handleBudgetAmountChange(e){
    const amount = e.target.value;
    setBudgetAmount(amount)
    setRemaining(getRemaining(amount, expenses));
  }
  function toggleSaveDisabled(description, amount) {
    if (description == '' || amount == '' || amount <= 0) {
      setIsSaveDisabled(true)
    } else {
      setIsSaveDisabled(false)
    }
  }
  
  function handleCategoryChange(e) {
    const category = e.target.options[e.target.selectedIndex].text
    setCurrentCategoryId(e.target.value)
    setCurrentCategory(category)
  }
  function handleDescriptionChange(e) {
    const description = e.target.value;
    setCurrentDescription(description)
    toggleSaveDisabled(description, currentAmount);
  }

  function handleAmountChange(e) {
    const amount = e.target.value;
    setCurrentAmount(parseInt(amount));
    toggleSaveDisabled(currentDescription, amount);
  }
  
  function getRemaining(amount, expenses) {
    let totalExpenses = 0;

    for(let expense of expenses) {
      totalExpenses += expense.amount;
    }

    return amount - totalExpenses;
  }

  function saveExpense() {
    
    const expense = {
      id: uuidv4(),
      budgetId: budgetId,
      categoryId: currentCategoryId,
      category: currentCategory,
      description: currentDescription,
      amount: currentAmount
    }

    // add the expense object with all of the information in the budget 
    const items = [...expenses, expense];
    setExpenses(items);
    setRemaining(getRemaining(budgetAmount, items));
    //reset the state of category, description and amount?
    setCurrentCategoryId('0');
    setCurrentCategory('Recurring Bills');
    setCurrentDescription('');
    setCurrentAmount('');
      
  }

  function handleEditExpenseClick(e) {
    const id = e.currentTarget.getAttribute('data-id');
    const expense = expenses.find(expense => expense.id == id);
    console.log(expense);
  
    //prefill values
    setCurrentExpenseId(expense.id);
    setCurrentCategoryId(expense.categoryId);
    setCurrentCategory(expense.category);
    setCurrentDescription(expense.description);
    setCurrentAmount(expense.amount);
  
  }

  function updateExpense() {
    const expensesCopy = expenses.map(expense => {
      if (expense.id == currentExpenseId) {
        return {
          ...expense,
          categoryId: currentCategoryId,
          category: currentCategory,
          description: currentDescription,
          amount: currentAmount
        }
      } else {
        return expense;
      }
    });
    setExpenses(expensesCopy)
    setRemaining(getRemaining(budgetAmount, expensesCopy));
  }

  function deleteExpense(e) {
    const id = e.currentTarget.getAttribute('data-id');
    
    let expensesCopy = [];
    for (let expense of expenses) {
      if (expense.id !== id) {
        expensesCopy.push({...expense});
      }
      
    }
   
    setExpenses(expensesCopy)
    setRemaining(getRemaining(budgetAmount, expensesCopy));
  }

    
    return (
      <div className='container-lg'>
            {/* <Suspense fallback={<p>Loading</p>}> */}
              <CreateBudgetApp 
              budgetAmount={budgetAmount}
              onBudgetAmountChange={handleBudgetAmountChange}
              remaining={remaining}
              expenses={expenses}
              onEditExpenseClick={handleEditExpenseClick}
              onDeleteExpenseClick={deleteExpense}
              />
            {/* </Suspense> */}

          <ExpenseModal 
            id='createExpenseModal'
            title='Create expense'
            disabled={isSaveDisabled}
            currentCategoryId={currentCategoryId}
            currentCategory={currentCategory}
            currentDescription={currentDescription}
            currentAmount={currentAmount}
            onCategoryChange={handleCategoryChange}
            onDescriptionChange={handleDescriptionChange}
            onAmountChange={handleAmountChange}
            onSave={saveExpense}
          />
          <ExpenseModal
            id='editExpenseModal' //needs to be different
            title='Edit expense'
            disabled={isSaveDisabled}
            currentCategoryId={currentCategoryId}
            currentCategory={currentCategory}
            currentDescription={currentDescription}
            currentAmount={currentAmount}
            onCategoryChange={handleCategoryChange}
            onDescriptionChange={handleDescriptionChange}
            onAmountChange={handleAmountChange}
            onSave={updateExpense} //needs to be different
    
            />
       </div>
    )
  
}