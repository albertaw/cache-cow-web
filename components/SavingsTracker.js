import { useState, useEffect } from "react";
import AddPaymentModal from './AddPaymentModal';
import Digits from "./Digits";
import PaymentList from "./PaymentList";

export default function SavingsTracker() {
    const [goal, setGoal] = useState(0);
    const [numPayments, setNumPayments] = useState(0);
    const [payment, setPayment] = useState(0);
    const [totalPaid, setTotalPaid] = useState(0);
    const [currentPayment, setCurrentPayment] = useState('');
    const [numDigits, setNumDigits] = useState(4);

    const goalFormatted =  goal.toLocaleString('en', {useGrouping:true});

    useEffect(() => {
       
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

  

    function increment(beg, end, key) {
        let el = document.getElementById(key);
        let id = setInterval(frame, 150);
        let start = beg;
        let final = end < beg ? end + 10 : end;
        function frame() {
            if (start == final) {
                clearInterval(id);
            } else {
                start += 1;
                el.innerHTML = start % 10;
                console.log("el", el);
            }
        }
    }

    function startAnimation(begDigits, endDigits) {
        for (let i = 0; i < numDigits; i++) {
            increment(begDigits[i], endDigits[i], "digit"+i);
        }
    }
    
    function convertToDigits(num) {
        let digits = Array(numDigits).fill(0);    //may need to pad with zeros
        let i = numDigits - 1;
        while(num > 0) {
            const digit = num % 10;
            digits[i] = digit;
            i -= 1;
            num = Math.floor(num/10);
        }
        return digits;
    }

    function onAddPayment() {
        const endTotal = parseInt(currentPayment) + totalPaid;
        const begDigits = convertToDigits(totalPaid);
        const endDigits = convertToDigits(endTotal);
        console.log(begDigits, endDigits);
        startAnimation(begDigits, endDigits);

        sessionStorage.setItem("totalPaid", endTotal)
        setTotalPaid(endTotal);
        setCurrentPayment('');  
    }

    

    return (
        <div>
            <div className="text-end container">
                <button type="button" class="btn btn-primary btn-sm text-uppercase fw-bold mt-1" data-bs-toggle="modal" data-bs-target="#addPaymentModal">Add Money</button>
            </div>
            <div className="container-sm">
                <h1 className="text-center text-uppercase mb-3 mt-3">Savings Tracker</h1>
                <p id="goal" className='text-center display-6 m-0'>Goal: ${goalFormatted}</p>
                <Digits num={convertToDigits(totalPaid)}/>
                <PaymentList 
                    totalPaid={totalPaid}
                    numPayments={numPayments}
                    payment={payment}/>
            </div>
            <AddPaymentModal 
                currentPayment={currentPayment}
                onPaymentChange={setCurrentPayment}
                onAddPayment={onAddPayment}/>
        </div>
        
    )
}