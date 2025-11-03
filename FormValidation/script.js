

function ValidateForm(){
    var returnVal = true;
    
    var name = document.forms['MyForm']['fname'].value;
    console.log(name);
    var email = document.forms['MyForm']['email'].value;
    console.log(email);
    var msg = document.forms['MyForm']['msg'].value;
    console.log(msg);

    if(name === ""){
        alert("Please enter your full name.");
        return returnVal = false;
    }

    let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email === ""){
        alert("Please enter your email.");
        return returnVal = false;
    }

    if(!emailpattern.test(email)){
        alert("Please enter a valid email address.");
       return returnVal = false;
    }


    if(msg === ""){
        alert("Please enter you message.");
       return returnVal = false;
    }

    alert("Form submitted successfully!");
    return returnVal;
};