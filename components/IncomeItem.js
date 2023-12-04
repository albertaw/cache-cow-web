export default function IncomeItem(props) {
    return (
        <div className='row mb-3 g-2'>
            <label for="amount" className="form-label col-7 col-form-label"><h4 className='text-uppercase fw-bold'>Budget Amount</h4></label>
            <div className='col-4'>
              <div className='input-group '>
                <span class="input-group-text">$</span>
                <input type="number" className="form-control form-control-lg" name="income" placeholder="0" value={props.value} onChange={props.onChange} />
              </div>
            </div>
        </div>
    )
}