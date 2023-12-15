export default function ExpenseModal({
    id,
    title,
    disabled,
    currentCategoryId,
    currentDescription,
    currentAmount,
    onCategoryChange,
    onDescriptionChange,
    onAmountChange,
    onSave
}) {

    return (
        <div id={id} class="modal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title fw-bold">{title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <select data-cy="categorySelect" id="selectCategory" class="form-select form-select-lg mb-3" aria-label="Categories" value={currentCategoryId} onChange={onCategoryChange}>
                            <option value="0">Recurring Bills</option>
                            <option value="1">Food</option>
                            <option value="2">Entertainment</option>
                            <option value="3">Credit Cards and Loans</option>
                            <option value="4">Savings</option>
                        </select>
                        <input data-cy="descriptionInput" type="text" className="form-control form-control-lg mb-3" placeholder="Description" value={currentDescription} onChange={onDescriptionChange}  />
                        <input data-cy="amountInput" type="number" className="form-control form-control-lg" placeholder="Amount" value={currentAmount} onChange={onAmountChange} />
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary btn-lg text-uppercase fw-bold" data-bs-dismiss="modal">Close</button>
                        <button data-cy="saveBtn" type="button" class="btn btn-primary btn-lg text-uppercase fw-bold"  data-bs-dismiss="modal" onClick={onSave} disabled={disabled}>Save</button>
                    </div>
                </div>
            </div>
        </div>   
      
    )
}