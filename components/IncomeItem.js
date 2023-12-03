export default function IncomeItem(props) {
    return (
        <div className='row mb-3 g-2'>
            <label for="amount" className="form-label col-3 col-form-label"><h4 className='text-uppercase fw-bold'>Amount</h4></label>
            <div className='col-4'>
              <div className='input-group '>
                <span class="input-group-text">$</span>
                <input type="number" className="form-control form-control-lg" name="income" value={props.value} onChange={props.onChange} />
              </div>
            </div>
        </div>
    )
}