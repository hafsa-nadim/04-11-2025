setInterval(()=>{
 document.getElementById('time').textContent = new Date().toLocaleTimeString() + ' mon';
},1000);


// its takes 2 arrguments 1.code 2.time

// let x = document.getElementById('x').innerText = "Hi";

// id = getElementById
// class = getElementByClassName
// tag = getElementByTagName
// all elements = queryselectorAll
// just first = queryselector

// let date = new Date();
// date.setDate(7);//1 - 31
// console.log(date);

//  let month = new Date();
// month.setMonth(8);//0 - 11 //sep
// console.log(month);

//  let hours = new Date();
// hours.setHours(16);//0-23
// console.log(hours);

//  let minutes = new Date();
// minutes.setMinutes(45);//0-59
// console.log(minutes);

//  let sec = new Date();
//  sec.setSeconds(34);//0-59
// console.log(sec);

// function data (){
// let name = prompt('Enter your name:');
// let age = prompt("Enter your age:");
// console.log('User Name: ' + name + " User Age: "+ age);
// }
// data();
// data();
// data();

// function tellTime (){
//     let now = new Date();
//     let hours = now.getHours();
//     let minutes = now.getMinutes();
//     let sec = now.getSeconds();
//    document.writeln("Time: " + hours + ":" + minutes + ":" + sec);
// }
// tellTime();

// let toggleBtn = document.getElementById('toggleBtn');//target html btn
// let isDarkMode = false;

// toggleBtn.addEventListener('click' , ()=>{
//     if(isDarkMode){
//         document.body.style.backgroundColor = 'white';
//         document.body.style.color = 'black';
//         toggleBtn.textContent = 'Switch to Dark Mode';
//     }
//     else{
//         document.body.style.backgroundColor = 'black';
//         document.body.style.color = 'white';
//         toggleBtn.textContent = 'Switch to Light Mode';
//     }
//     isDarkMode = !isDarkMode;
// })
