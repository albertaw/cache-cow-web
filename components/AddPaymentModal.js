export default function AddPaymentModal({currentPayment, onPaymentChange, onAddPayment}) {
    return (
        <div id="addPaymentModal" class="modal" tabIndex="-1">
            <div class="modal-dialog modal-sm">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title fw-bold">Add Savings</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <input data-cy="amountInput" type="number" className="form-control form-control-lg" placeholder="Amount" value={currentPayment} onChange={(e) => {onPaymentChange(e.target.value)}}/>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary text-uppercase fw-bold" data-bs-dismiss="modal">Close</button>
                        <button data-cy="saveBtn" type="button" class="btn btn-primary text-uppercase fw-bold"  data-bs-dismiss="modal" onClick={onAddPayment}>Save</button>
                    </div>
                </div>
            </div>
        </div>   
    )
}