function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPass").value;

  const storedEmail = localStorage.getItem("email");
  const storedPassword = localStorage.getItem("password");

  if (!email || !password) {
    alert("All fields are required");
    return false;
  }

  if (email === storedEmail && password === storedPassword) {
    alert("Login successful");
    return true;
  } else {
    alert("Invalid email or password");
    return false;
  }
}
