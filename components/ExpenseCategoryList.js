import ExpenseCategory from "./ExpenseCategory";

export default function ExpenseCategoryList(props) {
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

    const groupings = Object.values(groupBy(props.budget));
    
    const accordion = groupings.map(item => 
        <ExpenseCategory
            categoryId={item.categoryId}
            category={item.category}    
            expenses={item.expenses}
            onEdit={props.onEdit}
            onDelete={props.onDelete} />
    )
    
    return <div className="accordion accordion-flush" id="accordionFlushExample">{accordion}</div>
}