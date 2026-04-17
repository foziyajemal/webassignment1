function validateRegister() {
  let fname = document.getElementById("fname").value;
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (fname === "" || username === "" || password === "") {
    alert("Please fill all required fields");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }

  return true;
}

function validateLogin() {
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  if (user === "" || pass === "") {
    alert("All fields required");
    return false;
  }
  return true;
}
