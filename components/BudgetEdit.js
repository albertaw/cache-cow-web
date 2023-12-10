export default function BudgetEdit(props) {
    return (
        <div id="budgetEdit" className='row mb-3 g-0 border'>
            <label for="budget" className="form-label col-12 col-sm-6 col-form-label text-uppercase fw-bold fs-4">Budget Amount</label>
            <div className='col-10 col-sm-4'>
              <div className='input-group'>
                <span className="input-group-text">$</span>
                <input type="number" className="form-control form-control-lg" name="budget" placeholder="0" value={props.value} onChange={props.onChange} />
              </div>
            </div>
            <div className="col-2">
              <button type="button" id="btnSaveBudgetAmount" className="btn btn-lg btn-primary float-end" onClick={props.onClick}>
                <svg xmlns="http://www.w3.org/2000/svg" height="16" width="14" viewBox="0 0 448 512"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
              </button>
            </div>
        </div>
    )
}