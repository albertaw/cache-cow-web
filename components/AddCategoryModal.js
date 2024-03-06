export default function AddCategoryModal({
    categoryType,
    categories,
    currentCategory,
    onCategoryChange,
    currentAmount,
    onAmountChange,
    onSave
}) {

    function Option({categoryId, categoryName}) {
        return (
            <option 
                key={`option${categoryId}`}
                value={categoryId}>{categoryName}</option>
        )
    }

    const options = []
    categories.forEach(category => {
        if (category.type == categoryType) {
            options.push(
                <Option 
                    categoryId={category.id} 
                    categoryName={category.name} />)
        }
    });
    
    return (
        <div id={`addCategoryModal${categoryType}`} class="modal" tabindex="-1">
            <div class="modal-dialog modal-sm">
                <div class="modal-content">
                    <div class="modal-header">
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <select class="form-select form-select-lg mb-3" aria-label="Default select example" >
                            {options}
                        </select>
                        <input class="form-control form-control-lg" type="number" placeholder="amount" aria-label="amount form"></input>
                    </div>  
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary btn-lg text-uppercase fw-bold" data-bs-dismiss="modal">Close</button>
                        <button data-cy="saveBtn" type="button" class="btn btn-primary btn-lg text-uppercase fw-bold" data-categoryType={categoryType} data-bs-dismiss="modal" onClick={() => onSave()}>Save</button>
                    </div>
                </div>
            </div>
        </div>   
      
    )
}