import { Modal } from 'react-bootstrap';

export default function CreateExpenseModal(props) {
    return (
        <div id="createExpenseModal" class="modal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title fw-bold">Create Expense</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <select class="form-select form-select-lg mb-3" aria-label="Default select example">
                        <option selected value="0">Bills and Utilities</option>
                        <option value="1">Food</option>
                        <option value="2">Entertainment</option>
                        <option value="3">Credit Cards and Loans</option>
                        <option value="4">Savings</option>
                    </select>
                    <input type="text" className="form-control form-control-lg mb-3" placeholder="Description" value={props.description} onChange={props.onExpenseDescriptionChange}/>
                    <input type="number" className="form-control form-control-lg" placeholder="Amount" value={props.amount} onChange={props.onExpenseAmountChange}/>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary btn-lg text-uppercase fw-bold" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary btn-lg text-uppercase fw-bold" data-bs-dismiss="modal" disabled={props.canSave} onClick={props.onClick}>Save</button>
                </div>
                </div>
            </div>
        </div>   
      
    )
}



{/* <Modal.Dialog show={props.show} onHide={props.handleClose} id="createExpenseModal">
                <Modal.Header closeButton>
                    <Modal.Title>Create Expense</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <select class="form-select form-select-lg mb-3" aria-label="Default select example">
                        <option selected value="1">Bills and Utilities</option>
                        <option value="2">Food</option>
                        <option value="3">Entertainment</option>
                        <option value="4">Credit Cards and Loans</option>
                        <option value="5">Savings</option>
                    </select>
                    <input type="text" className="form-control form-control-lg mb-3" name="description" placeholder="Description" />
                    <input type="number" className="form-control form-control-lg" name="amount" placeholder="Amount" />
                </Modal.Body>
                <Modal.Footer>
                    <button type="button" class="btn btn-secondary btn-lg text-uppercase fw-bold" data-bs-dismiss="modal" onClick={props.onClick}>Close</button>
                    <button type="button" class="btn btn-primary btn-lg text-uppercase fw-bold" onClick={props.onClick}>Save</button>
                </Modal.Footer>
            </Modal.Dialog> */}