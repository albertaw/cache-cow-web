import { useState, useEffect } from 'react';

export default function SavingsCalculator() {
    /*
    payment = goal x frequency / deadline
    goal = deadline / frequency x payment
    state = frequency, deadline
    */
    const [payment, setPayment] = useState('');
    const [frequency, setFrequency] = useState('day');
    const [deadline, setDeadline] = useState(1);
    const [deadlineType, setDeadlineType] = useState('month');
    const [goal, setGoal] = useState('');

    const conversion = {"day": 1, "week": 7, "semi-month": 15, "month": 30}

    useEffect(() => {
        const data = sessionStorage.getItem("goal");
        if (data) {
            const obj = JSON.parse(data);
            setPayment(obj.payment);
            setFrequency(obj.frequency);
            setDeadline(obj.deadline);
            setDeadlineType(obj.deadlineType);
            setGoal(obj.goal);
        }
    }, []);
    
    function calcGoal(payment, deadline, deadlineType, frequency) {
        const convertedDeadline = deadline * conversion[deadlineType];
        const convertedFrequency = conversion[frequency];

        const goalAmount = Math.round(convertedDeadline / convertedFrequency) * payment;
        return goalAmount;
    }

    function handlePaymentChange(e) {
        const payment = e.target.value;
        setPayment(payment);
        setGoal(calcGoal(payment, deadline, deadlineType, frequency));
    }

    function handleFrequencyChange(e) {
        const frequency = e.target.value;
        setFrequency(frequency);
        setGoal(calcGoal(payment, deadline, deadlineType, frequency));
    }

    function handleDeadlineChange(e) {
        const deadline = e.target.value;
        setDeadline(deadline);
        setGoal(calcGoal(payment, deadline, deadlineType, frequency));
    }

    function handleDeadlineTypeChange(e) {
        const deadlineType = e.target.value;
        setDeadlineType(deadlineType);
        setGoal(calcGoal(payment, deadline, deadlineType, frequency));
    }

    function handleGoalChange(e) {
        const goalAmount = e.target.value;
        setGoal(goalAmount);
        const convertedDeadline = deadline * conversion[deadlineType];
        const convertedFrequency = conversion[frequency];
        const paymentAmount = goalAmount * Math.round(convertedFrequency / convertedDeadline);
        setPayment(paymentAmount);
    }

    function handleSaveGoal() {
        //save to session storage
        const convertedDeadline = deadline * conversion[deadlineType];
        const convertedFrequency = conversion[frequency];
        const numPayments = convertedDeadline /convertedFrequency;
        const data = {
            payment: payment,
            frequency: frequency,
            deadline: deadline,
            deadlineType: deadlineType,
            goal: goal,
            numPayments: numPayments,
        }

        sessionStorage.setItem('goal', JSON.stringify(data));
        //show success banner
        const alertContainer = document.getElementById('alertContainer');
        const wrapper = document.createElement('div');
        const alert = `
            <div class="alert alert-dark alert-dismissible fixed-top d-flex align-items-center" role="alert">
                <i class="bi bi-check-lg me-2"></i>
                <div>Goal created. Go to savings to track progress.</div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `
        wrapper.innerHTML = alert;
        alertContainer.append(wrapper);
    }
    return (
        <div className="container-sm">
            <div id="alertContainer"></div>
            <h1 className='text-center text-uppercase mt-3 mb-3'>Savings Calculator</h1>
            <div className="row mb-3">
                <label className="text-uppercase fw-bold fs-4 mb-1">Payment</label>
                <div className='input-group'>
                    <span className="input-group-text">$</span>
                    <input type="number" className="form-control form-control-lg" value={payment} onChange={handlePaymentChange} />
                </div>
            </div>
            <div className="row mb-3">
                <label className="text-uppercase fw-bold fs-4 mb-1">Frequency</label>
                <div className="col-12">
                    <select class="form-select form-select-lg" value={frequency} onChange={handleFrequencyChange}>
                        <option value="day">Daily</option>
                        <option value="week">Weekly</option>
                        <option value="semi-month">Semi-Monthly</option>
                        <option value="month">Monthly</option>
                    </select>
                </div>
            </div>
            <div className="row mb-3">
                <label className="text-uppercase fw-bold fs-4 mb-1">Deadline</label>
                <div className='col-4'>
                    <input type="number" className="form-control form-control-lg" value={deadline} onChange={handleDeadlineChange} />
                </div>
                <div className="col-8">
                    <select class="form-select form-select-lg" value={deadlineType} onChange={handleDeadlineTypeChange}>
                        <option value="day">Days</option>
                        <option value="week">Weeks</option>
                        <option value="month">Months</option>
                    </select>
                </div>
            </div>
            <div className="row mb-3">
                <label className="text-uppercase fw-bold fs-4 mb-1">Total</label>
                <div className='input-group'>
                    <span className="input-group-text">$</span>
                    <input type="number" className="form-control form-control-lg" value={goal} onChange={handleGoalChange} />
                </div>
            </div>
            <div class="row g-0 mb-10">
                <button type="button" class="btn btn-primary btn-lg text-uppercase fw-bold" onClick={handleSaveGoal}>Save goal</button>
            </div>
        </div>
    )
}