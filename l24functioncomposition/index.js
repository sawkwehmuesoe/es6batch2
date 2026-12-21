import pkg from "lodash/fp.js";
const {compose}= pkg; // Destructure compose from lodash



let username = " Hsu Lae ";

const removespace = (name)=>name.trim();

const setuppercase = (name)=>name.toUpperCase();

const setmessage1 = (name)=>`Hello ${name}. Have a nice day`;

const setmessage2 = (name)=> (message) => `Hello ${name}. ${message}`;


// without lodash
const rstone = setmessage1(setuppercase(removespace(username))); // Hello HSU LAE. Have a nice day
// console.log(rstone);

// without lodash
const rsttwo = setmessage2(setuppercase(removespace(username)))('Have a nice day'); // Hello HSU LAE. Have a nice day
console.log(rsttwo); // Hello friend!, How are you.

// with lodash (using compose )
const rstthree = compose(setmessage1,setuppercase,removespace);
console.log(rstthree(username)); // Hello HSU LAE. Have a nice day



function sayhello(){
    return function(){
        return "Hello friend!, How are you.";
    }
}

let getfun = sayhello();
let printmsg = getfun();


console.log(printmsg); //  Hello friend!, How are you.



// (=> Method 1)

function sumfun(num1){
    return function(num2){
        return num1+num2;
    }
}


let getsumfun = sumfun(5);
let result1 = getsumfun(20);
console.log(result1); // 25

let result2 = sumfun(50);
console.log(result2(1)); // 51 

let result3 = sumfun(50)(200);
console.log(result3); // 250





// => Shorthand (Method 2)
let multifun = (num1) => num2 => num1*num2;

let getmultifun = multifun(5);
let resultone = getmultifun(2);
console.log(resultone); // 10

let resulttwo = multifun(50);
console.log(resulttwo(2)); // 100

let resultthree = multifun(25)(4);
console.log(resultthree); // 100






// node index.js 

// https://lodash.com/
// npm i --save lodash


