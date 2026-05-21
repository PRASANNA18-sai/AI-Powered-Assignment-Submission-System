// SECTION NAVIGATION

function showSection(sectionId){

    let sections =
    document.querySelectorAll(".section");

    sections.forEach(function(section){

        section.classList.remove("active");

    });

    document.getElementById(sectionId)
    .classList.add("active");

}

// LOGIN FUNCTION

function loginUser(){

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(name === "" ||
       email === "" ||
       password === ""){

        document.getElementById("message")
        .innerHTML =
        "Please fill all details";

    }

    else{

        document.getElementById("userName")
        .innerHTML = name;

        document.getElementById("userEmail")
        .innerHTML = email;

        showSection("dashboard");

    }

}

// DASHBOARD NAVIGATION

function showDash(sectionId){

    let sections =
    document.querySelectorAll(".dash-section");

    sections.forEach(function(section){

        section.classList.remove("activeDash");

    });

    document.getElementById(sectionId)
    .classList.add("activeDash");

}

// UPLOAD FUNCTION

function uploadAssignment(){

    document.getElementById("uploadMessage")
    .innerHTML =
    "Assignment Uploaded Successfully";

}

// LOGOUT

function logoutUser(){

    showSection("home");

}