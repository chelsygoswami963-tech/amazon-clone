const container = document.getElementById("container");
const registerbtn = document.getElementById("register");
const loginbtn = document.getElementById("login");

registerbtn.addEventListener("click", () => {
  container.classList.add("active");
});


const googleBtns = document.querySelectorAll('.google-btn');

googleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Simulate Google Sign-In
    const googleName = prompt("Enter your name to continue with Google:", "Google User");
    if (googleName) {
      const user = { name: googleName, email: "google-user@gmail.com", password: "google-auth-token" };
      localStorage.setItem("amazon_current_user", JSON.stringify(user));
      alert("Successfully signed in with Google!");
      window.location.href = "index.html";
    }
  });
});


const signupBtn = document.getElementById("signup-btn");
const signinBtn = document.getElementById("signin-btn");

signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  if (name && email && password) {
    localStorage.setItem(email, JSON.stringify({ name, email, password }));
    alert("Registration Successful! Please Sign In.");
    container.classList.remove("active");
  } else {
    alert("Please fill in all fields.");
  }
});

signinBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const email = document.getElementById("signin-email").value;
  const password = document.getElementById("signin-password").value;

  const user = JSON.parse(localStorage.getItem(email));

  if (user && user.password === password) {
    localStorage.setItem("amazon_current_user", JSON.stringify(user));
    alert("Login Successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid Email or Password.");
  }
});

loginbtn.addEventListener("click", () => {
  container.classList.remove("active");
});