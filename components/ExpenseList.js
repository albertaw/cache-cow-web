import ExpenseItem from "./ExpenseItem"

export default function ExpenseList(props) {
    const expenses = props.expenses.map(expense => 
       <ExpenseItem 
            id={expense.id}
            description={expense.description}
            handleDescriptionChange={props.handleDescriptionChange}
            amount={expense.amount}
            handleExpenseChange={props.handleExpenseChange}
            onEdit={props.onEdit}
            onDelete={props.onDelete}
       />

    )

    return <ul className="list-unstyled">{expenses}</ul>
}