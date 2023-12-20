import { useState, useEffect } from "react";
import AddPaymentModal from '../components/AddPaymentModal';

export default function SavingsTracker() {
    const [goal, setGoal] = useState(0);
    const [numPayments, setNumPayments] = useState(0);
    const [payment, setPayment] = useState(0);
    const [totalPaid, setTotalPaid] = useState(0);
    const [currentPayment, setCurrentPayment] = useState('');

    const goalFormatted =  goal.toLocaleString('en', {useGrouping:true});

    useEffect(() => {
        const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
        const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

        const data = sessionStorage.getItem("goal");
        if (data) {
            const obj = JSON.parse(data);
            setGoal(obj.goal);
            setNumPayments(obj.numPayments);
            setPayment(obj.payment);
        }

        const totalPaid = parseInt(sessionStorage.getItem("totalPaid"));
        if (totalPaid) {
            setTotalPaid(totalPaid);
        }
    }, []);

    function PaymentUnpaid(props) {
        return (
            <div className="col-2 text-center">
                <span className="d-block">${payment}</span>
                <i className="display-2 bi bi-piggy-bank"></i>
            </div>
        )
    }

    function PaymentPaid(props) {
        return (
            <div className="col-2 text-center">
                <span className="d-block">${payment}</span>
                <i className="display-2 bi bi-piggy-bank-fill text-pink"></i>
            </div>
        )
    }

    function PaymentInProgress(props) {
        const value = (props.amount / payment) * 100;
        const remaining = payment - props.amount;
        const style = {
            width: value + '%'
        }

        return (
            <div className="col-2" data-bs-toggle="popover">
                <div className="p-2" >
                    <div class="progress" style={{height: "8px"}} role="progressbar" aria-label="Basic example" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"  data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title={`$ ${remaining} left`}>
                        <div className="progress-bar bg-secondary" style={style}></div>
                    </div>
                </div>
               
                <i className="display-2 bi bi-piggy-bank"></i>
             
            </div>
        )
    }

    function PaymentList(props) {
        const payments = [];
        let paid = totalPaid;
    
        for (let i = 0; i < numPayments; i++) {
            if (paid >= payment) {
                payments.push(<PaymentPaid key={i} />);
                paid -= payment
            } else if (paid > 0) {
                payments.push(<PaymentInProgress key={i} amount={paid} />);
                paid = 0;

            } else {
                payments.push(<PaymentUnpaid key={i} />)
            }   
        }

        return (
            <div className="row mb-10">{payments}</div>
        )
    }

    function onAddPayment() {
        const total = parseInt(currentPayment) + totalPaid;
        sessionStorage.setItem("totalPaid", total)
        setTotalPaid(total);
        setCurrentPayment('');
    }

    

    return (
        <div>
            <div className="text-end container">
                <button type="button" class="btn btn-primary btn-sm text-uppercase fw-bold mt-1" data-bs-toggle="modal" data-bs-target="#addPaymentModal">Add Money</button>
            </div>
            <div className="container-sm">
                <h1 className="text-center text-uppercase mb-3 mt-3">Savings Tracker</h1>
                <p id="goal" className='text-center display-5 mb-3 '>${totalPaid} of ${goalFormatted}</p>
                <PaymentList />
            </div>
            <AddPaymentModal 
                currentPayment={currentPayment}
                onPaymentChange={setCurrentPayment}
                onAddPayment={onAddPayment}/>
        </div>
        
    )
}