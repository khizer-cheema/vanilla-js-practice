console.log(0==false);
console.log(""==false);
console.log(null >=0);
console.log(null <=0);
console.log(null == undefined);
console.log(""==false);
console.log(NaN === NaN);
console.log(undefined === NaN);
let obj1 = {
  name:"khizer",
  age:30
}
let obj2 = {
  name:"khizer",
  age:30
}
console.log(obj1===obj2);
console.log("ab" + "cd")
console.log("ab" - "cd");
console.log(true || "hello");
console.log(true && "hello");
console.log(Array(3) == ",,");

// CURRYING IN JAVASCRIPT
function add(a,b,c){
  return a+b+c;
}
let re = add(1,2,3);
re;


function addC(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

let res = addC(1)(2)(4);
console.log(res); 

function greet(language,title,name){
if(language==="en") return `Hello, ${title} ${name}`;
if(language==="es") return `Hola, ${title} ${name}`;
}
let gr = greet("es","Mr.","Ali");
gr;
const greetC = language => title=> name =>{
  if(language==="en") return  `Hello ${title} ${name}`
  if(language==="es") return  `Hola ${title} ${name}`
  if(language==="ur") return `${title} ${name} کیسے ہو`
}
const greetInEnglish = greetC("en");
const greetInSpanish = greetC("es");
const greetInUrdu = greetC("ur");

console.log(greetInEnglish("Mr.")("Ali"));
console.log(greetInSpanish("Mr.")("Ali"));
console.log(greetInUrdu("جناب")("علی"));

// ANY GENERAL FUNCTION INTO A CURRIED FUNCTION
function curry(fn){
  return function curried(...args){
    if(args.length >= fn.length){
      // if enough arguments,call original function
      return fn.apply(this,args);
    } else{
      // otherwise return a new function waiting for more args
      return function(...nextArgs){
        return curried.apply(this,args.concat(nextArgs));
      }
    }
  }
}
// USE OF GENERAL FUNCTION curry
// consider we have a function fn named as add
function add(a,b,c){
  return a+b+c;
}

const curriedAdd1 = curry(add);
console.log(curriedAdd1(1)(2)(3))
console.log(curriedAdd1(1,2)(3))
console.log(curriedAdd1(1)(2,3))
console.log(curriedAdd1(1,2,3))
// result: with our curry, you can pass arguments one by one, or in groups - it still works.
// REAL LIFE USE CASE
const data = [
  {category:"fruit",name:"apple"},
  {category:"vegetable",name:"carrot"},
  {category:"pulses",name:"Maisur"},
  {category:"fruit",name:"banana"}
]
const filterBy = curry((key,value,arr)=>arr.filter(obj=> obj[key]===value))
const filterByCategory = filterBy("category");
const filterFruit = filterByCategory("vegetable");
console.log(filterFruit(data))

// make a curried function of a simple function
function buildHouse(step1,step2,step3){
  return `a house building process involves step-wise:step-1:${step1},step-2:${step2},step-3:${step3}`
}
const home = buildHouse("lay foundation","make structure","paint");
home;
function buildHouseCurried(step1){
  return function(step2){
    return function(step3){
      return `a house building process involves step-wise:step-1:${step1},step-2:${step2},step-3:${step3}`
    }
  }
}
const houseC =buildHouseCurried("lay foundation")("make structure")("paint");
houseC;

// PARTIALLY APPLIED CURRY FUNCTIONS IN JAVASCRIPT

const addn = (a,b) => a+b;
const addnCurried = (a)=>(b)=> a+b;
const addTwenty = addnCurried(10)(10)
addTwenty;
const addTwentyRef = addnCurried(20);
console.log(addTwentyRef(30));
console.log(addTwentyRef(2)*3);
console.log(addTwentyRef(30)+4);

// CURRYING WITH OBJECTS
const employee = {
  name:"khizer",
  age:32
}
function propery(obj){
  return function(key){
    return obj[key]
  }
}
const accessEmployee = propery(employee)
const employeeName = accessEmployee("name");
const employeeAge = accessEmployee("age");
employeeName
employeeAge
// IF INPUT WAS DYNAMIC then CURRY FUNCTION
function partial(fn,...args){
  return(..._args)=>{
    return fn(...args,..._args)
  }
}

function multiply(p,q,r){
  return p*q*r;
}
let product = partial(multiply,7);
let natija =product(2,3);
console.log(natija)

/***********************************************
 *  SMART DISCOUNT SYSTEM
 *  Demonstrates:
 *   - Currying
 *   - Partial Application
 *   - Callbacks
 *   - Preserving `this`
 ***********************************************/

const calcPrice = curry((price,discount,tax)=>{
  const discountedPrice = price - (price*discount)/100;
  const finalPrice = discountedPrice + (discountedPrice*tax)/100;
  return finalPrice;
});

// CALLBACK DEMO

function processPrice(price,callback){
  console.log(`Processing price: ${price}`);
  const result = callback(price);
  console.log(`Result after processing: ${result}`);
}

//  USING THIS IN OBJECT

const shop = {
  name:"Sahi Mart",
  tax:7,
  applyDiscount(price,discount){
    //uses curry internally with this.tax
    const fn = curry((p,d,t)=>{
      return p - (p*d)/100 + (p*t)/100;
    });
    return fn(price)(discount)(this.tax);
  }
};
//  RESULTS
console.log(calcPrice(100)(10)(5));
//lock price=200,discount=15;
const discount200 = partial(calcPrice,200,15)
console.log(discount200(5));
processPrice(300,(p)=>calcPrice(p)(20)(8));
console.log(shop.applyDiscount(500,20));

