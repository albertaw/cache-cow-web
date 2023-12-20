function Digit({id, value}) {
    return (
        <span id={id}>{value}</span>
    )
}

export default function Digits({num}) {
    let nums = [];
    
    for(let i = 0; i < num.length; i++) {
        nums.push(<Digit key={i} id={`digit` + i} value={num[i]} />)
    }

    return <div className='text-center display-6 mb-3'><span>Saved: $</span>{nums}</div>
}