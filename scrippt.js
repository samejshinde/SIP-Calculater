let button = document.querySelector("button");
let invest = document.querySelector("#invest")
let pro = document.querySelector("#profit")
let result = document.querySelector("#result");

const displayValue = (FV, investedAmount, profit) => {
    invest.innerText = `Total invested value = ${investedAmount}`
    pro.innerText = `Total Profit = ${profit}`
    result.innerText = `Final return is = ${FV}`
}

const logic = (amount, intrest, period) => {
    let i = intrest / (12 * 100)
    let p = period * 12

    let FV = amount * (((1 + i) ** p - 1) / i) * (1 + i)
    let investedAmount = amount * p;
    let profit = FV - investedAmount
    displayValue(FV, investedAmount, profit)
}


button.addEventListener("click", () => {
    let amount = parseInt(document.querySelector("#invested-amount-per-month").value)
    let intrest = parseInt(document.querySelector("#intrest-rate").value)
    let period = parseInt(document.querySelector("#SIP-period-in-month").value)
    logic(amount, intrest, period);

})