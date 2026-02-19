function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (email === "" && email.includes("@")) {
        alert("Please enter a valid email");
        return;
    }

    if (message.length < 5) {
        alert("Message must be at least 5 characters long");
        return;
    }
    let userData = {
        name: name,
        email: email,
        message: message
    };

    localStorage.setItem("formData", JSON.stringify(userData));
    let data=JSON.parse(localStorage.getItem("formData"));
    console.log(data.name);
    console.log(data.email);
    console.log(data.message);
    
    alert("Form submitted successfully!");
}
