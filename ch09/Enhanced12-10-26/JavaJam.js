const mySubmit = document.getElementById("mySubmit");
const myPhone = document.getElementById("myPhone");
const menu = document.getElementById("menu")

if(mySubmit)
{
    mySubmit.onclick = function()
    {
        let cupAmt;
        cupAmt = document.getElementById("myCupAmt").value;
        document.getElementById("myPrice").textContent = `Endless Cup $${cupAmt}`; 
    }
}

if(myPhone)
{
    myPhone.addEventListener("blur", function()
    {
        const phoneNumber = this.value;
        const validator = /^\d{3}-\d{3}-\d{4}$/;
        const phoneError = document.getElementById("phoneError");
        const emptySpace = document.getElementById("emptySpace");

        if (!validator.test(phoneNumber) && phoneNumber !== "") 
        {
            phoneError.textContent = "Invalid phone number. Format example: 888-555-5555";
            phoneError.style.display = "block"
            emptySpace.style.display = "block"
        }
        else
        {
            phoneError.textContent = "";
            phoneError.style.display = "none";
            emptySpace.style.display = "none"
        }
    });
}

if (menu) 
{
    let checkboxes = document.querySelectorAll('input[name="select"]');

    checkboxes.forEach(function(argument) 
    {
        argument.addEventListener("change", function() 
        {
            let total = 0;
            checkboxes.forEach(function(string) 
            {
                if (string.checked) 
                {
                    total += parseFloat(string.value);
                }
            });
            document.getElementById("total").textContent = total.toFixed(2);
        });
    });
}

    