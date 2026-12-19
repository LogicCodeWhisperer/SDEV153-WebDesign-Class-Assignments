const app = document.getElementById("app")
const feedback = document.getElementById("feedback");
const displayCount = document.getElementById("characterCount");
const textarea = document.getElementById("text");
const main = document.getElementById("main")
const phone = document.getElementById("Phone");
const Submit = document.getElementById("Submit")
const email = document.getElementById("Email")
const state = document.getElementById("State");
const zip = document.getElementById("Zip");

if (state)
{
    state.addEventListener("blur", function()
    {
        const homeState = this.value;
        const validator = /^[A-Z]{2}$/;                       //Validates State format letter casing 
        const stateError = document.getElementById("stateError");

        if (!validator.test(homeState) && homeState !== "") 
        {
            stateError.textContent = "Invalid format";
            stateError.style.display = "block"
        }
        else
        {
            stateError.textContent = "";
            stateError.style.display = "none";
        }
    });
}  

if (zip)
{
    zip.addEventListener("blur", function()
    {
        const Zip = this.value;
        const validator = /^[0-9]{5}$/;                          //Validates Zip is digits 
        const ZipError = document.getElementById("ZipError");

        if (!validator.test(Zip) && Zip !== "") 
        {
            ZipError.textContent = "Invalid format";
            ZipError.style.display = "block"
        }
        else
        {
            ZipError.textContent = "";
            ZipError.style.display = "none";
        }
    });
}

if(phone )
{
    phone.addEventListener("blur", function()
    {
        const phoneNumber = this.value;
        const validatorP = /^\(\d{3}\) \d{3}-\d{4}$/;             //validates phone number format (888) 555-5555
        const validatorD = /^\d{3}-\d{3}-\d{4}$/;                 //validates phone number format 888-555-5555
        const phoneError = document.getElementById("phoneError");

        if (!validatorP.test(phoneNumber) && !validatorD.test(phoneNumber) && phoneNumber !== "") 
        {
            phoneError.textContent = "Invalid format";
            phoneError.style.display = "block"
        }
        else
        {
            phoneError.textContent = "";
            phoneError.style.display = "none";
        }
    });
}

if (email)
{
    email.addEventListener("blur", function()
    {
        const userEmail = this.value
        const validator = /^[^\s@]+@[^\s@]+\.[^\s@]+$/            //Validates basic email format 
        const emailError = document.getElementById("emailError");

        if (!validator.test(userEmail) && userEmail !== "") 
        {
            emailError.textContent = "Invalid format";
            emailError.style.display = "block"
        }
        else
        {
            emailError.textContent = "";
            emailError.style.display = "none";
        }
    });
}

if(textarea && displayCount)
{
    const maxLength = 300;
    
    function countUpdate()
    {
        const length = textarea.value.length;
        const remaining = maxLength - length;
        displayCount.textContent = remaining + ' characters remaining';
    }

    textarea.addEventListener('input', countUpdate);
}

if (app || feedback)
{
    Submit.onclick = function()
    {   
        const submitNav = document.getElementById("submitNav");
        const submitMain = document.getElementById("submitMain");
        const submitWrapper = document.getElementById("wrapper");
        const mainElement = document.querySelector("main");
        const headerLogo = document.querySelector("header")

        if (app)
        {
            app.addEventListener("submit", function(event)
            {
                //Stops browser from normal form action submit 
                event.preventDefault();

                //gets input values from form using element id's
                const FName = document.getElementById("FName").value;
                const LName = document.getElementById("LName").value;
                const Address = document.getElementById("Address").value;
                const City = document.getElementById("City").value;
                const State = document.getElementById("State").value;
                const Zip = document.getElementById("Zip").value;
                const Phone = document.getElementById("Phone").value;
                const Email = document.getElementById("Email").value;
                const Start = document.getElementById("Start").value;
                const formattedDate = new Date(Start + "T00:00:00").toLocaleDateString(); //Changes the displayed format to match user region
                const Experience = document.getElementById("text").value;
                

                //Stores current session user input temporarily
                sessionStorage.setItem("FName", FName);
                sessionStorage.setItem("LName", LName);
                sessionStorage.setItem("Address", Address);
                sessionStorage.setItem("City", City);
                sessionStorage.setItem("State", State);
                sessionStorage.setItem("Zip", Zip);
                sessionStorage.setItem("Phone", Phone);
                sessionStorage.setItem("Email", Email);
                sessionStorage.setItem("Start", Start);
                sessionStorage.setItem("Experience", Experience);

                //Displays stored user inputs to feedbackMain block
                document.getElementById("displayFName").textContent = FName;
                document.getElementById("displayLName").textContent = LName;
                document.getElementById("displayAddress").textContent = Address;
                document.getElementById("displayCity").textContent = City;
                document.getElementById("displayState").textContent = State;
                document.getElementById("displayZip").textContent = Zip;
                document.getElementById("displayPhone").textContent = Phone;
                document.getElementById("displayEmail").textContent = Email;
                document.getElementById("displayStart").textContent = formattedDate;
                document.getElementById("displayExperience").textContent = Experience;

            });//End of app.addEventListener("submit", function(event)
        }//End of if (app)

        if (feedback)
        {
            feedback.addEventListener("submit", function(event)
            {
                //Stops browser from normal action submit
                event.preventDefault();

                //gets input values from form using element id's
                const name = document.getElementById("Name").value;
                const email = document.getElementById("Email").value;
                const comments = document.getElementById("text").value;

                //Stores current session user input temporarily
                sessionStorage.setItem("Name", name);
                sessionStorage.setItem("Email", email);
                sessionStorage.setItem("Comments", comments);

                //Displays stored user inputs to feedbackMain block
                document.getElementById("displayName").textContent = name;
                document.getElementById("displayComments").textContent = comments;
                document.getElementById("displayEmail").textContent = email;
                
            });
        }//End of if (feedback)

        //Changes page display
        submitWrapper.style.gridTemplateAreas = `"h h" "m m" "f f"`;            //Changes grid to display without nav
        mainElement.style.borderLeft = "none";
        headerLogo.style.backgroundImage = "url('Images/CHCHeaderDesktop.png')" //Places header image while nav is not displayed
        main.style.display = "none";                                            //default main div does not display
        submitNav.style.display = "none";                                       //
        submitMain.style.display = "block";
    }//End of Submit.onclick = function()
}

//redirects to named page
//  
//  Submit.onclick = function(event)
//  {
//      event.preventDefault();
//      window.location.href = "./pageName.html"
//  }