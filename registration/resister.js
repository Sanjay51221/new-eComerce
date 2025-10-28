const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const number = document.getElementById("number").value
  const password = document.getElementById("password").value
  const imageUrl = document.getElementById("imageUrl").value

  const userData = {
    name:name,
    email:email,
    number:number,
    password:password,
    imageUrl:imageUrl,
  }

  const users = JSON.parse(localStorage.getItem("users")) || []
  users.push(userData);
  localStorage.setItem("users", JSON.stringify(users))

  alert("User registered successfully!")
        window.location.href = "../login/sanjay.html";
  form.reset()
});
