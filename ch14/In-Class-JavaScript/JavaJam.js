let cupAmt;
let textbox = document.getElementById("amountbox");
document.getElementById("mySubmit").onclick = function()
{
    cupAmt = document.getElementById("myCupAmt").value;
    document.getElementById("myPrice").textContent = `Price of the Endless Cup is $${cupAmt}`;
}