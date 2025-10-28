//in java script all keyies are may or may not be a string, but in JSON the keyies are bust be in string format

// promises,asyc and await makes the js acicronoue to sycronoue
// CALL BACK HELL..
// to over come from the call back hell problem, js invented promise
// promise have 3 state 1.panding ,2.resolve ,3.resect

// const salary=100000
// const bikepromise= new Promise((resolve,reject)=>{
//     if(salary>99999){
//         resolve("father gave a dukati")
//     }else{
//         reject("father gave a splender")
//     }
// })
// // console.log(bikepromise)


// bikepromise.then((data)=>{
//         console.log(data)
// }).catch((err)=>{
//     console.log(err)
// })

// console.log("first")
// console.log("demo")

// const name="sanjay"
// const jobpromise=new Promise((resolve,reject)=>{
//     if (name==="sanjay"){
//         resolve("you can do the job")
//     }else{
//         resect("you can't do the job")
//     }
// })

// jobpromise.then((info)=>{
//     console.log(info)
// }).catch((err)=>{
//     console.log(err)
// })

// const backendData=fetch("https://api.github.com/users",{method:"GET"})

//!then catch block
// backendData.then((data)=>{

//     const result=data.json()
//         result.then((res)=>{
//             console.log(res)
//         }).catch(()=>{
//             console.log(err)
//         })

// }).catch((err)=>{
//     console.log(err)
// })

// asynic await block

// async function fdata(){
//     const backendData= await fetch("https://api.github.com/users",{method:"GET"})
//     const result=await backendData.json()
//     console.log(result)
// }




 

// fdata()

// const users = document.querySelector("#users");
// const analytics = document.querySelector("#analytics");
// const cardsSection = document.querySelector(".cards");
// const searchInput = document.querySelector("#search");

// let currentData = [];  // shared data for both users & analytics
// let currentMode = "";  // either "users" or "analytics"

// // Fetch GitHub Users
// const fetchUsers = async () => {
//   const response = await fetch("https://api.github.com/users");
//   const result = await response.json();
//   currentData = result;
//   currentMode = "users";
//   displayCards(currentData);
// };

// // Fetch Products
// const fetchProducts = async () => {
//   const response = await fetch("https://fakestoreapi.com/products");
//   const result = await response.json();
//   currentData = result;
//   currentMode = "analytics";
//   displayCards(currentData);
// };

// // Display Cards (Users or Analytics)
// function displayCards(data) {
//   cardsSection.replaceChildren();

//   if (data.length === 0) {
//     const card = document.createElement("div");
//     card.setAttribute("class", "card");
//     card.innerHTML = `<h3>No data found</h3>`;
//     cardsSection.appendChild(card);
//     return;
//   }

//   data.forEach((item) => {
//     const card = document.createElement("div");
//     card.setAttribute("class", "card");

//     if (currentMode === "users") {
//       card.innerHTML = `
//         <img src="${item.avatar_url}" alt="${item.login}">
//         <h3>${item.login}</h3>
//       `;
//     } else if (currentMode === "analytics") {
//       card.innerHTML = `
//         <img src="${item.image}" alt="${item.title}">
//         <h3>${item.title}</h3>
//       `;
//     }

//     cardsSection.appendChild(card);
//   });
// }

// // Event Listeners
// users.addEventListener("click", fetchUsers);
// analytics.addEventListener("click", fetchProducts);

// searchInput.addEventListener("input", () => {
//   const query = searchInput.value.toLowerCase();
//   let filtered;

//   if (currentMode === "users") {
//     filtered = currentData.filter((user) =>
//       user.login.toLowerCase().startsWith(query)
//     );
//   } else if (currentMode === "analytics") {
//     filtered = currentData.filter((product) =>
//       product.title.toLowerCase().includes(query)
//     );
//   }

//   displayCards(filtered);
// });




// //Users

// const users=document.querySelector("#users")
// const cards_section=document.querySelector(".cards")
// const searchInput = document.querySelector("#search")

// let allusers=[]

// const ftechusers=async()=>{
//         const response=await fetch("https://api.github.com/users", { method: "GET" })
//         const result=await response.json()
//         allusers=result
//         displayusers(allusers)
// }

// function displayusers(allusers){
//     cards_section.replaceChildren()
//     if(allusers.length===0){
//         const card=document.createElement("div")
//         card.setAttribute("class","card")
//         card.innerHTML=`<h3>No data found</h3>  `
//              cards_section.appendChild(card)
//     }else{
//       allusers.map((ele)=>{
//         const card=document.createElement("div")
//         card.setAttribute("class","card")
//         card.innerHTML=`
//                         <img src=${ele.avatar_url} alt=${ele.login}>
//                         <h3>${ele.login}</h3>`
//         console.log(card)
//         cards_section.appendChild(card)
//        })
//     }
    
// }

// users.addEventListener("click",ftechusers)

// searchInput.addEventListener("input",()=>{
//     const query=searchInput.value
//     if(query.length===0){
//         displayusers(allusers)
//     }
//     else{
//         const filterusers=allusers.filter((user)=>user.login.toLowerCase().startsWith(query))
//     displayusers(filterusers)
//     }
// })

// //products

// const analytics = document.querySelector("#analytics")
// const cardsection = document.querySelector(".cards")
// const searchInputs = document.querySelector("#search")

// let allProducts = []

// const fetchAnalytics = async () => {
//   const response = await fetch("https://fakestoreapi.com/products", { method: "GET" })
//   const result = await response.json()
//   allProducts = result
//   displayAnalytics(allProducts)
// };

// function displayAnalytics(allProducts) {
//   cardsection.replaceChildren()
//   if (allProducts.length === 0) {
//     const card = document.createElement("div")
//     card.setAttribute("class", "card")
//     card.innerHTML = `<h3>No data found</h3>`
//     cardsection.appendChild(card)
//   }else{
//      allProducts.map((ele) => {
//     const card = document.createElement("div")
//     card.setAttribute("class", "card")
//     card.innerHTML = `
//                       <img src=${ele.image} alt=${ele.title}>
//                       <h3>${ele.title}</h3>`
//     console.log(card)
//     cardsection.appendChild(card)
//   })
//   }
 
// }

// analytics.addEventListener("click", fetchAnalytics);

// searchInputs.addEventListener("input", () => {
//   const query = searchInputs.value
//   if (query.length === 0) {
//     displayAnalytics(allProducts);
//   } 
//   else {
//     const filtered = allProducts.filter((product) =>product.title.toLowerCase().includes(query))
//     displayAnalytics(filtered);
//   }
// });



//gayatri

//! The code starts

// Targeting part
const users = document.querySelector("#users") // User button targeted
const dataSection = document.querySelector(".data") // The display "div.data" under welcome part targeted
const searchInput = document.querySelector("#search") // Search bar input targeted
const welcome = document.querySelector("#welcome")
const dashboard = document.querySelector("#dashboard");
const logout = document.querySelector("#logout");


let allusers = [] // The array will store all the datas from api

// Function for data fetching and showing after click on user
const ftechusers = async () => {
    const response = await fetch("https://api.github.com/users", { method: "GET" })
    const result = await response.json()
    allusers = result
    displayusers(allusers)
    // console.log(allusers);
}

// Function for displaying users in a card format
function displayusers(allusers) {
    dataSection.replaceChildren()
    if (allusers.length === 0) {
        const card = document.createElement("div")
        card.setAttribute("class", "notFound")
        card.innerHTML = `<h3>No Data found</h3>  `
        // console.log(card)
        dataSection.appendChild(card)
    } else {
        allusers.map((ele) => {
            const card = document.createElement("div")
            card.setAttribute("class", "card")
            card.innerHTML = `
                        <img src=${ele.avatar_url} alt=${ele.login}>
                        <h3>${ele.login}</h3>  `
            console.log(card)
            dataSection.appendChild(card)
        })
    }
}


// users.addEventListener("click", ftechusers)

// searchInput.addEventListener("input", () => {
//     const query = searchInput.value.toLowerCase()
//     if (query.length === 0) {
//         displayusers(allusers)
//     }
//     else {
//         const filterusers = allusers.filter((user) => user.login.toLowerCase().startsWith(query))
//         displayusers(filterusers)
//     }
// })



//! products

const products = document.querySelector("#products")

let allproducts = []

const fetchProducts = async () => {
    const response = await fetch("https://fakestoreapi.com/products", { method: "GET" })
    const result = await response.json()
    allproducts = result
    displayProducts(allproducts)

    // console.log(allusers);
}

function displayProducts(allproducts) {
    dataSection.replaceChildren()
    if (allproducts.length === 0) {
        const card = document.createElement("div")
        card.setAttribute("class", "notFound")
        card.innerHTML = `<h3>No Data found</h3>  `
        // console.log(card)
        dataSection.appendChild(card)
    } else {
        allproducts.map((ele) => {
            const card = document.createElement("div")
            card.setAttribute("class", "card")
            card.innerHTML = `
                        <img src=${ele.image} alt=${ele.id}>
                        <p>${ele.title.slice(0, 15)}</p>  `
            console.log(card)
            dataSection.appendChild(card)
        })
    }
}


// products.addEventListener("click", fetchProducts)

//! Searching code

let activeLink = null;
let links = document.querySelectorAll("#users , #products, #settings, #dashboard")
const alllinks = Array.from(links)

alllinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        alllinks.forEach((l) => {
            l.classList.remove("active")
        })
        e.currentTarget.classList.toggle("active")
        if (link.innerText === "Users") {
            activeLink = "Users"
            welcome.innerText = "welcome to users dashboard"
            ftechusers()
        } else if (link.innerText === "Products") {
            activeLink = "Products"
            welcome.innerText = "welcome to shopping dashboard"
            fetchProducts()
        }
        else if (link.innerText === "Dashboard") {
            activeLink = "Dashboard"
            welcome.innerText = "welcome to dashboard"
            dataSection.replaceChildren()
        }
        
        else {
            alert("You clicked another option")
        }
    })
});

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    if (activeLink === 'Users') {
        const filterusers = allusers.filter((user) => user.login.toLowerCase().startsWith(query))
        displayusers(filterusers)
    }
    else if (activeLink === 'Products') {
        const filterproduct = allproducts.filter((p) => p.title.toLowerCase().startsWith(query))
        displayProducts(filterproduct)
    }
     else if (activeLink === 'settings') {
        const settings = settings.filter((settings) => settings.title.toLowerCase().startsWith(query))
        displaysettins(filtersettings)
    }
    else if (activeLink === 'logout') {
        const filterlogout = logout.filter((logout) => logout.title.toLowerCase().startsWith(query))
        displaylogout(filterlogout)

        window.location.href = "login.html";
    }

})







