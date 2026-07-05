let refisterForm = document.querySelector("#registerForm");
let rusername = document.querySelector("#rusername");
let rpassword = document.querySelector("#rpassword");




refisterForm.addEventListener("submit", (e) => {
    e.preventDefault()

    if (rusername.value.trim() === "" || rpassword.value.trim() === "") {
        alert("Please fill all fields")

        return;
    }

    let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    let exist = users.find(user => user.username === rusername.value.trim())

    if (exist) {
        alert("username already exist")
        return;
    }


    users.push({
        username: rusername.value.trim(),
        password: rpassword.value.trim()
    })

    localStorage.setItem("registeredUsers", JSON.stringify(users));

    alert("Registered Successfully")

    rusername.value = ""
    rpassword.value = ""

    window.location.href = "index.html";
})