let fullName = document.querySelector("#fullName");
let currency = document.querySelector("#currency");
let saveBtn = document.querySelector(".save-btn");

window.addEventListener("DOMContentLoaded", () => {
    let name = localStorage.getItem("name");
    let curr = localStorage.getItem("currency");

    if (name) fullName.value = name;
    if (curr) currency.value = curr;
});


saveBtn.addEventListener("click", () => {

    localStorage.setItem("name", fullName.value);
    localStorage.setItem("currency", currency.value);

    alert("Saved Successfully ✅");


    window.dispatchEvent(new Event("profileUpdated"));

    window.location.href = "Dashboard.html";
});