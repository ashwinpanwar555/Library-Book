console.log("Login JavaScript Connected!");
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(function(user) {
        return user.email === email && user.password === password;
    });

    if (foundUser) {
        alert("Login Successful! Welcome " + foundUser.name);

        localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

        window.location.href = "index.html";
    } 
    else {
        document.getElementById("loginMessage").innerText =
            "Invalid Email or Password!";
    }
});

