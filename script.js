function calculateSIP(){

    let monthlyInvestment = Number(document.getElementById("investment").value);

    let annualRate = Number(document.getElementById("rate").value);

    let years = Number(document.getElementById("years").value);

    let monthlyRate = annualRate / 12 / 100;

    let months = years * 12;

    let maturityAmount =
    monthlyInvestment *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
    (1 + monthlyRate);

    let invested = monthlyInvestment * months;

    let returns = maturityAmount - invested;

    document.getElementById("invested").innerHTML =
    "₹" + invested.toFixed(2);

    document.getElementById("returns").innerHTML =
    "₹" + returns.toFixed(2);

    document.getElementById("total").innerHTML =
    "₹" + maturityAmount.toFixed(2);

}