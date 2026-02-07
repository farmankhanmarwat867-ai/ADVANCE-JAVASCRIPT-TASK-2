// // Task 1: User Profile Viewer (Optional Chaining + Nullish)
// const user = {
//  name: "Alex",
//  address: {
//  city: "Berlin"
//  }
// };
// console.log("TASK 1:", user?.name);
// console.log("TASK 1:", user.address?.city);
// console.log("TASK 1:", user?.phone ?? "Not provided");

// // Task 2: Login Status Message (Ternary Operator)
// const isLoggedIn = true;
// const loginMessage = isLoggedIn ? "Welcome back!" : "Please log in.";
// console.log("TASK 2:", loginMessage);

// // Task 3: Product Price Checker (Nullish vs OR)

// const product = {
//  name: "Laptop",
//  price: 0
// };
// const displayPrice = product.price ?? "Price not available";
// console.log("TASK 3:", displayPrice); 

// // Task 5: Promise with Condition (Resolve or Reject)
// const hasMoney = true;
// const buyCoffee = new Promise((resolve, reject) => {
//  if (hasMoney) {
//    resolve("Coffee bought ");
//  } else {
//    reject("Not enough money ");
//  }
// });

// buyCoffee
//  .then(message => console.log("TASK 5:", message))
//  .catch(error => console.error("TASK 5:", error));


// let loading= true;
// const age = 20;
// const agepromise = new Promise((resolve, reject) => {
//   if(loading){
//     setTimeout(() => {
//       resolve("Age is 25");
//     }, 2000);
//   } else {
//     reject("Failed to load age");
//   }
// });
// console.log(loading && "loading...");


// agepromise
//   .then(message => console.log("TASK 6:", message))
//   .catch(error => console.error("TASK 6:", error));


fetch('https://fakestoreapi.com/products/1')
            .then(res=>res.json())            
            .then(json=>console.log(json))