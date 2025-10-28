// const arr=["rajat","amit","kesab","shiva"]
// arr.map((ele)=>{
//     const h1=document.createElement("h1")
//     h1.innerText=ele
//     console.log(h1)
//     document.body.appendChild(h1)
// })

//nav bar logic
const navlist= document.querySelector(".navlist")
// console.log(navlist)

const arr=["home","about","service","contact"]

arr.map((ele)=>{
    const li=document.createElement("li")
    li.innerText=ele
    // console.log(li)
    navlist.appendChild(li)
})
// popup form logic

const loginform=document.querySelector(".loginform")
// console.log(loginform)
const loginbtn =document.querySelector("#loginbtn")
// console.log(loginbtn)
loginbtn.addEventListener("click",()=>{
    loginform.style.display="block"
})

const closebtn=document.querySelector(".closebtn")
// console.log(closebtn)
closebtn.addEventListener("click",()=>{
    loginform.style.display="none"
})

// otp generate

let otpvalue = null;

const otpbtn = document.querySelector(".otpbtn");
otpbtn.addEventListener("click", generateOTP);

function generateOTP() {
  otpvalue = Number(Math.floor(1000 + Math.random() * 9000));
  alert("Your OTP is: " + otpvalue);
}


//!form handling logic

// const userData={
//     name:"sanjay",
//     email:"sanjay@gmail.com",
//     password:"sanjay@123"
// }

// const userData = JSON.parse(localStorage.getItem("userData")) || {};
// console.log(Object.keys(userData).length > 0 ? "User data exists" : "No user data found");

// const form = document.querySelector("#form")
// // console.log(form)

// const email=document.querySelector("#email")
// const password =document.querySelector("#password")
// const otp= document.querySelector("#otp")
// console.log(email,password,otp)
// form.addEventListener("submit",(event)=>{
// event.preventDefault()
//     if (email.value===userData.email && password.value===userData.password){
//         if(otp.value==otpvalue){
//             email.value=""
//             password.value=""
//             otp.value=""
//             console.log("login successfully")
//             window.location.href="./dashboard.html"
//         }else{
//             console.log("invelid otp")
//         }
//     }else{
//         console.log("invelid credientials")
//     }

// })


// Get form elements
const form = document.querySelector("#form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const otp = document.querySelector("#otp");

// Submit handler
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailVal = email.value;
  const passwordVal = password.value;
  const otpVal = otp.value;

  //Fetch user array from localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Try to find matching email & password
  const matchedUser = users.find(
    (user) => user.email === emailVal && user.password === passwordVal
  );

  if (matchedUser) {
    if (otpVal == otpvalue) {
      alert("Login successful");
      // Optional: store current logged in user
      localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
      
      // Clear fields
      email.value = "";
      password.value = "";
      otp.value = "";

      // Redirect
      window.location.href = "../dashboard/dashboard.html";
    }else{
      alert("Invalid OTP")
    }
  } else {
    alert("Invalid email or password");
  }
});



//media quary logic

const menuBar = document.querySelector('.menubar');
const rightNav = document.querySelector('.rightnav');

menuBar.addEventListener('click', () => {
    rightNav.classList.toggle('show'); // Toggle class
});


