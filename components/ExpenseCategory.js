import ExpenseList from "./ExpenseList";

export default function ExpenseCategory(props) {
    return (
        <div class="accordion-item">
            <h2 class="accordion-header">
                <button data-cy="category-header" class="accordion-button fs-4" type="button" data-bs-toggle="collapse" data-bs-target={'#category'+props.categoryId} aria-expanded="false" aria-controls="flush-collapseOne">
                    {props.category}
                </button>
            </h2>
            <div id={'category'+props.categoryId} class="accordion-collapse collapse show">
                <div class="accordion-body">
                    <ExpenseList 
                        expenses={props.expenses}
                        onEdit={props.onEdit}
                        onDelete={props.onDelete} />
                </div>
            </div>
        </div>
    )
}