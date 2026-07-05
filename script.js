let loginForm = document.querySelector("#loginForm");
let username = document.querySelector("#username");
let password = document.querySelector("#password");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault()

    if (username.value.trim() === "" || password.value.trim() === "") {
        alert("Please fill all the fields")
        return;
    }


    let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    let UserFound = users.find(function (user) {



        return (
            user.username === username.value.trim() &&
            user.password === password.value.trim()
        );

        console.log("user foundf");
    });
    if (UserFound) {

        localStorage.setItem("loggedInUser", UserFound.username);

        console.log("Saved:", localStorage.getItem("loggedInUser"));

        window.location.href = "Dashboard.html";

    } else {
        window.location.href = "register.html";
        alert("user not found please register");
    }



    loginForm.reset()
})

