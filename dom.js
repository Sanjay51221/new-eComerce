//target the node
//! DOM Selector
    //1. getElementById
        //Note-1: if the id is present then it return the respective node..else return null.
        //Note-2: if doplicate id present it return the first node.
        //Note-3: it will accept only one argument.
        //Note-4: it will select one element at a time. 
        // console.log(document.getElementById("Demo"))
    
    //2.getElementsByClassName()
        //Note-1: if class name is present,it willselect all the elements which have the same class name,if class name is not present it return a empty HTML collection.
        //Note-2: if we want specific node inside HTMLCollection, we can use index value
        //Note-3: it will accept only one class name at a time
        //Note-4: it will select 1 or more then 1 at a time 
        // const list=document.getElementsByClassName("item")
        // console.log(list)
    
    //3.getElementByTagName()   
        //Note-1: if tag name is present,it willselect all the elements which have the same tag name,if class name is not present it return a empty HTML collection.
        //Note-2: if we want specific node inside HTMLCollection, we can use index value
        //Note-3: it will accept only one class name at a time
        //Note-4: it will select 1 or more then 1 at a time 
        // console.log(document.getElementsByTagName("p"))

    //4.querySelector
        //Note-1: it will select id | class | tag name but only one at a time
        //Note-2: it will target one element at a time
        // const ele=document.querySelector("#Demo")
        // const ele=document.querySelector(".item")
        // const ele=document.querySelector("p")
        // console.log(ele)

     //5.querySelectorAll
        // const data= document.querySelectorAll("#Demo")
        // console.log(data)

        // const data2= document.querySelectorAll("#Demo,.item,p")
        // console.log(data2)

//!   CRUD OPERATION IN DOM
  //C- CREATE
  //R- READ
  //U- UPDATE
  //D- DELETE


    //! C- CREATE
    //createElement("tagNam")
        // const h1=document.createElement("h1")
        // console.log(h1)
    
    //! R- READ
        // const h1=document.querySelector("#Demo")
        // // console.log(h1)
        // console.log(h1.innerText)

        // const div= document.querySelector("div")
        // // console.log(div.innerText)
        // console.log(div.innerHTML)

    //! U- UPDATE
        // const h1= document.querySelector("#Demo")
        // h1.innerText="krishna"
        // console.log(h1)

     //! D- DELETE
        // const h1= document.querySelector("#Demo")
        // h1.remove()


// Create a element in DOM and print on the UI

    // const h1= document.createElement("h1")
    // h1.innerText="Hello Galaxy..!"
    // console.log(h1)

    // document.body.appendChild(h1)


// Create a loop to tierate a list of names & print it on UI

    // const myList=["nitesh","dube","sikher","dinesh","ritu","jaydev"]

    // myList.map((ele,i)=>{
    //     const h1=document.createElement("h1")
    //     h1.innerText=`${i+1}.${ele}`
    //     console.log(h1)
    //     document.body.appendChild(h1)
    // })



//! create a order list fruites using dom add the list items into the ol list.

// const fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple","Grapes", "Watermelon", "Papaya", "Kiwi", "Strawberry", "Blueberry","jack fruit", "Cherry", "Guava", "Litchi"]

// const ol = document.createElement("ol")
// // console.log(ol)
// document.body.appendChild(ol)

// fruits.map((fruit,i) => {
//   const li = document.createElement("li")
//   li.innerText = fruit
// // console.log(li)
// ol.style.listStyle="lower-roman"
// ol.appendChild(li)
// })

// Giving css to js

// const h1= document.createElement("h1")
// h1.innerText="hello"

// h1.setAttribute("id","demo")
// h1.setAttribute("class","remo")
// console.log(h1)
// // h1.style.color="yellow"
// // h1.style.backgroundColor="black"
// document.body.appendChild(h1)
    
    




