export default function ExpenseEdit(props) {
    return (
        <li key={props.id}>
            <div className='row mb-3 g-2'>
                <div className='col-sm-7'>
                    <input type="text" data-id={props.id} className='form-control form-control-lg' name="description" placeholder='Description' value={props.description} onChange={props.handleDescriptionChange} />
                </div>
                <div className='col-sm-4'>
                    <div className='input-group'>
                    <span className="input-group-text">$</span>
                    <input type="number" data-id={props.id} className="form-control form-control-lg" name="amount" placeholder="0" value={props.amount} onChange={props.handleExpenseChange} />
                    </div>
                </div>
                <div className='col-1'>
                    <button type="button" data-id={props.id} className="btn btn-primary btn-lg fw-bold" onClick={props.onClick}>
                       X
                    </button>
                </div>
            </div>
        </li>
    )
}