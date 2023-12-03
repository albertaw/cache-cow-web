import ExpenseItem from "./ExpenseItem"

export default function ExpenseList(props) {
    const expenses = props.expenses.map(expense => 
       <ExpenseItem 
            key={expense.id}
            id={expense.id}
            description={expense.description}
            handleDescriptionChange={props.handleDescriptionChange}
            amount={expense.amount}
            handleExpenseChange={props.handleExpenseChange}
            onClick={props.onClick}
       />

    )
    return <ul className="list-unstyled">{expenses}</ul>
}