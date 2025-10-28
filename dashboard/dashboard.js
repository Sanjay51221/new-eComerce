//Targeting DOM Elements
// const users = document.querySelector("#users");
// const products = document.querySelector("#products");
// const settings = document.querySelector("#settings");
// const logout = document.querySelector("#logout");
// const dataSection = document.querySelector(".cards");
// const searchInput = document.querySelector("#search");
// const sidebarItems = document.querySelectorAll(".sidebar nav p");
// const topbarTitle = document.getElementById("topbarTitle");

// let allusers = [];
// let allproducts = [];
// // let activeLink = null;

// //Fetch GitHub Users
// const fetchUsers = async () => {
//   const response = await fetch("https://api.github.com/users");
//   const result = await response.json();
//   allusers = result;
//   displayUsers(allusers);
// };

// //Fetch Fake Store Products
// const fetchProducts = async () => {
//   const response = await fetch("https://fakestoreapi.com/products");
//   const result = await response.json();
//   allproducts = result;
//   displayProducts(allproducts);
// };

// //Display Users
// function displayUsers(usersData) {
//   dataSection.replaceChildren();
//   if (usersData.length === 0) {
//     dataSection.innerHTML = `<div class="notFound"><h3>No Data found</h3></div>`;
//   } else {
//     usersData.forEach(user => {
//       const card = document.createElement("div");
//       card.className = "card";
//       card.innerHTML = `
//         <img src="${user.avatar_url}" alt="${user.login}" />
//         <h3>${user.login}</h3>
//       `;
//       dataSection.appendChild(card);
//     });
//   }
// }

// //Display Products
// function displayProducts(productsData) {
//   dataSection.replaceChildren();
//   if (productsData.length === 0) {
//     dataSection.innerHTML = `<div class="notFound"><h3>No Data found</h3></div>`;
//   } else {
//     productsData.forEach(product => {
//       const card = document.createElement("div");
//       card.className = "card";
//       card.innerHTML = `
//         <img src="${product.image}" alt="${product.title}" />
//         <p>${product.title.slice(0, 20)}</p>
//       `;
//       dataSection.appendChild(card);
//     });
//   }
// }



// // Search Functionality
// searchInput.addEventListener("input", () => {
//   const query = searchInput.value.toLowerCase();
//   if (activeLink === "Users") {
//     const filteredUsers = allusers.filter(user =>
//       user.login.toLowerCase().startsWith(query)
//     );
//     displayUsers(filteredUsers);
//   } else if (activeLink === "Products") {
//     const filteredProducts = allproducts.filter(product =>
//       product.title.toLowerCase().startsWith(query)
//     );
//     displayProducts(filteredProducts);
//   } else {
//     alert("Nothing is selected for search.");
//   }
// });

// // Sidebar Click Handling


// function setActive(linkElement) {
//   sidebarItems.forEach(item => item.classList.remove("active"));
//   linkElement.classList.add("active");
// }

// window.addEventListener("DOMContentLoaded", () => {
//   setActive(dashboard); // Highlight dashboard
// });


// users.addEventListener("click", () => {
//   activeLink = "Users";
//   setActive(users);
//   fetchUsers();
// });

// products.addEventListener("click", () => {
//   activeLink = "Products";
//   setActive(products);
//   fetchProducts();
// });

// settings.addEventListener("click", () => {
//   setActive(settings);
//   alert("Settings clicked.");
// });

// logout.addEventListener("click", () => {
//   setActive(logout);
//   alert("You have been logged out!");
//   window.location.href = "../login/sanjay.html";
// });

// dashboard.addEventListener("click", () => {
//   setActive(dashboard);
//   // dataSection.innerHTML = `<h2>Welcome to Dashboard</h2>`;
// });




const users = document.querySelector("#users")
const products = document.querySelector("#products")
const settings = document.querySelector("#settings")
const logout = document.querySelector("#logout")
const dashboard = document.querySelector("#dashboard")

const dataSection = document.querySelector(".cards")
const searchInput = document.querySelector("#search")
const sidebarItems = document.querySelectorAll(".sidebar nav p")
const topbarTitle = document.getElementById("topbarTitle")

const userAvatar = document.getElementById("userAvatar")
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"))

// const button=document.createElement("button")
// card.appendChild(button)

// Get user
// const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || { name: "Guest" }
let activeLink = "Dashboard"
let allusers = []
let allproducts = []

// Fetch GitHub Users
const fetchUsers = async () => {
  const response = await fetch("https://api.github.com/users")
  const result = await response.json()
  allusers = result
  displayUsers(allusers)
};

// Fetch Fake Store Products
const fetchProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products")
  const result = await response.json()
  allproducts = result
  displayProducts(allproducts)
};

// Display Users
function displayUsers(usersData) {
  dataSection.replaceChildren()
  if (usersData.length === 0) {
    dataSection.innerHTML = `<div class="notFound"><h3>No Data found</h3></div>`
  } else {
    usersData.forEach(user => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${user.avatar_url}" alt="${user.login}" />
        <h3>${user.login}</h3>`
      dataSection.appendChild(card);
    });
  }
}

// Display Products
function displayProducts(productsData) {
  dataSection.replaceChildren()
  if (productsData.length === 0) {
    dataSection.innerHTML = `<div class="notFound"><h3>No Data found</h3></div>`;
  } else {
    productsData.forEach(product => {
      const card = document.createElement("div")
      card.className = "card"
      card.innerHTML = `<img src="${product.image}" alt="${product.title}" />
                        <p>${product.title.slice(0, 20)}</p>
                        <button>bye</button>
                        <button>Add to cart</button>`
      dataSection.appendChild(card)
    })
  }
}

// Search
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase()
  if (activeLink === "Users") {
    const filtered = allusers.filter(user => user.login.toLowerCase().startsWith(query))
    displayUsers(filtered)
  } else if (activeLink === "Products") {
    const filtered = allproducts.filter(product => product.title.toLowerCase().startsWith(query))
    displayProducts(filtered)
  } else {
    alert("Nothing is selected for search.")
  }
});

// Set Active Style
function setActive(linkElement) {
  sidebarItems.forEach(item => item.classList.remove("active"))
  linkElement.classList.add("active")
}

// Action Map
const actions = {
  dashboard: () => {
    activeLink = "Dashboard";
    topbarTitle.innerText = `Welcome ${loggedInUser.name}`
    dataSection.replaceChildren();
  },
  users: () => {
    activeLink = "Users";
    topbarTitle.innerText = `${loggedInUser.name} User`
    fetchUsers();
  },
  products: () => {
    activeLink = "Products";
    topbarTitle.innerText = "Welcome to Shopping Dashboard"
    fetchProducts();
  },
  settings: () => {
    activeLink = "Settings";
    topbarTitle.innerText = "Welcome to Settings Dashboard"
    // alert("Settings clicked.")
  }
}

// Handle sidebar clicks
const allLinks = Array.from(document.querySelectorAll("#dashboard, #users, #products, #settings"));
allLinks.forEach(link => {
  link.addEventListener("click", e => {
    setActive(link);
    const key = link.id.toLowerCase()
    actions[key]?.();
  })
})

// Logout separately
logout.addEventListener("click", () => {
  setActive(logout);
  alert("You have been logged out!")
  localStorage.removeItem("loggedInUser")
  window.location.href = "../login/sanjay.html"
})

// Default load: highlight Dashboard
window.addEventListener("DOMContentLoaded", () => {
  setActive(dashboard)
  actions.dashboard()
});

if (loggedInUser?.imageUrl) {
  userAvatar.src = loggedInUser.imageUrl
} else {
  userAvatar.src = ""
}


