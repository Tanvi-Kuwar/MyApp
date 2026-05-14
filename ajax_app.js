// Get existing users from localStorage or create empty array
let users = JSON.parse(localStorage.getItem("users")) || [];

const form = document.getElementById("registerForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    const userData = {
      name,
      email,
      phone
    };

    // Simulate AJAX POST request
    ajaxPost(userData);
  });
}

function ajaxPost(data) {
  const xhr = new XMLHttpRequest();

  xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

  xhr.onload = function () {
    if (xhr.status === 201) {
      users.push(data);
      localStorage.setItem("users", JSON.stringify(users));

      alert("User Registered Successfully!");
      document.getElementById("registerForm").reset();
    }
  };

  xhr.send(JSON.stringify(data));
}