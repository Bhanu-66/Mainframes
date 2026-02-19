function signup() {
  const fname = document.getElementById("fname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const pnumber = document.getElementById("pnumber").value.trim();
  const email = document.getElementById("email").value.trim();
  const spass = document.getElementById("sp").value;
  const cpass = document.getElementById("cp").value;

  if (!fname || !lname || !pnumber || !email || !spass || !cpass) {
    alert("All fields are required");
    return false;
  }

  if (!/^[0-9]{10}$/.test(pnumber)) {
    alert("Enter valid phone number");
    return false;
  }

  if (spass !== cpass) {
    alert("Passwords do not match");
    return false;
  }

  if (spass.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", spass);

  alert("Signup successful");
  window.location.href = "Loginpage.html";
  return false;
}
