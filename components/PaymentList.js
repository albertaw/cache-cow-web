import { useEffect } from "react";



function PaymentUnpaid({payment}) {
    return (
        <div className="col-2 text-center">
            <span className="d-block">${payment}</span>
            <i className="display-2 bi bi-piggy-bank"></i>
        </div>
    )
}

function PaymentPaid({payment}) {
    return (
        <div className="col-2 text-center">
            <span className="d-block">${payment}</span>
            <i className="display-2 bi bi-piggy-bank-fill text-pink"></i>
        </div>
    )
}

function PaymentInProgress({payment, paidSoFar}) {
    const value = (paidSoFar / payment) * 100;
    const remaining = payment - paidSoFar;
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

export default function PaymentList({totalPaid, numPayments, payment}) {
    const payments = [];
    let paid = totalPaid;
    useEffect(() => {
        const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
        const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))
    }, []);
    
    for (let i = 0; i < numPayments; i++) {
        if (paid >= payment) {
            payments.push(<PaymentPaid key={i} payment={payment}/>);
            paid -= payment
        } else if (paid > 0) {
            payments.push(<PaymentInProgress key={i} payment={payment} paidSoFar={paid} />);
            paid = 0;

        } else {
            payments.push(<PaymentUnpaid key={i} payment={payment}/>)
        }   
    }

    return (
        <div className="row mb-10">{payments}</div>
    )
}