document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Demo credentials
    if (username === "admin" && password === "12345") {
        document.getElementById("message").innerHTML = "Login Successful!";
        document.getElementById("message").style.color = "green";
    } else {
        document.getElementById("message").innerHTML = "Invalid Username or Password!";
        document.getElementById("message").style.color = "red";
    }
});