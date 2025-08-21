// -------- REGISTER FUNCTION --------
document.addEventListener("DOMContentLoaded", () => {
  const regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("regUsername").value;
      const password = document.getElementById("regPassword").value;

      let users = JSON.parse(localStorage.getItem("users")) || [];

      // check if user already exists
      const userExists = users.find(u => u.username === username);
      if (userExists) {
        alert("Username already taken!");
        return;
      }

      // save new user
      users.push({ username, password });
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful! Please login.");
      window.location.href = "index.html";
    });
  }
});

// -------- LOGIN FUNCTION --------
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(u => u.username === user && u.password === pass);

  if (validUser) {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid username or password!");
  }
}
