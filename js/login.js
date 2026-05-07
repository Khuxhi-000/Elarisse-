document.addEventListener("DOMContentLoaded", () => {
  console.log("login.js loaded");

  const tabs = document.querySelectorAll(".tab");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const msg = document.getElementById("authMsg");

  
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      loginForm.classList.remove("active");
      signupForm.classList.remove("active");

      if (tab.dataset.tab === "login") {
        loginForm.classList.add("active");
      } else {
        signupForm.classList.add("active");
      }

      msg.textContent = "";
    });
  });

  
  signupForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = signupForm.querySelector('input[type="text"]').value.trim();
    const email = signupForm.querySelector('input[type="email"]').value.trim();
    const password = signupForm.querySelector('input[type="password"]').value.trim();

    console.log("Signup:", name, email, password);

    if (!name || !email || !password) {
      msg.textContent = "Please fill all fields!";
      return;
    }

    let users = JSON.parse(localStorage.getItem("elarisse_users")) || [];

    
    const exists = users.find(u => u.email === email);
    if (exists) {
      msg.textContent = "User already exists!";
      return;
    }

    users.push({ name, email, password });

    localStorage.setItem("elarisse_users", JSON.stringify(users));

    console.log("Stored Users:", users);

    msg.textContent = "✅ Account created! You can now login.";
    
    signupForm.reset();
  });

  
  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const password = loginForm.querySelector('input[type="password"]').value.trim();

    console.log("Login:", email, password);

    const users = JSON.parse(localStorage.getItem("elarisse_users")) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("elarisse_current_user", JSON.stringify(user));

      msg.textContent = "✅ Login successful! Redirecting...";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);

    } else {
      msg.textContent = "❌ Invalid email or password!";
    }
  });
});
