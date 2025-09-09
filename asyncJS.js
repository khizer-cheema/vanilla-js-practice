function value (){
  return 1;
}

console.log(value());

const value1 = function (){
  return 2;
}
console.log(value1());

const value2 = ()=> 3;
console.log(value2());

// CALL BACK UNDERSTANDINGS

function valueCL (clb){
  return clb();
};
// const clb = ()=> 4;
console.log(valueCL(()=>4));

const value1CL = function (clb,a,b){
  return clb(a,b);
}
let a = 6;
let b = 6;
const clb = function(x,y){
  return x+y;
};

console.log(value1CL(clb,a,b));

const  value2CL = (clb,a,b)=>{
  return clb(a,b);
}

console.log(value2CL(clb,a,b))

// OBJECTS WITH CALLBACK FUNCTION
const objCL = function (clb,val){
  return clb(val.a,val.b);
}

const obj = {
  a:2,
  b:3
}
const clbObj = function(x,y){
  return x + y;
}

console.log(objCL(clbObj,obj));

const person = {
  firstName: "John",
  lastName: "Doe",
}

const fullName = function(first,last){
  console.log(` my full name is ${first} ${last}`);
}
const personNameCLB = function(mergeName,user){
  return mergeName(user.firstName,user.lastName)
}

personNameCLB(fullName,person);

const fetchUsar = function(name,call){
  return call({user:name})
}
console.log(fetchUsar("khizer",(use)=> use.user));

// SETTIMEOUT ASYNC MIMIC

const fetchUser2 = function(userName,callback){
  setTimeout(() => {
    console.log("printing user...")
    callback({user:userName},callback2)
  }, 1000);
}
const callback2 = function(user){
  setTimeout(() => {
    const upper=user.user.toUpperCase();
    console.log(upper)
  },1000);
}

fetchUser2("khizer hayat",(u,next)=>{
  next(u)
});

// THREE STEP CALLBACK HELL

const fetchUser3 = function(userName,callback){
  setTimeout(() => {
    console.log("step 1: fetching user...");
    user=userName;
    user.fetched=true;
    callback({user:userName},processUser);
  }, 1000);
};

const processUser = function(user,callback){
  setTimeout(() => {
    console.log("step 2:Processing user...");
    user.processed = true;
    callback(user,saveUser);
  }, 1000);
}

const saveUser = function (user,callback){
  setTimeout(() => {
    console.log("step 3: saving user... ");
    user.saved = true;
    callback(user);
  }, 1000);
}

fetchUser3("khizer",(user,next)=>{
  console.log("user fetched:",user);
  next(user,(user,next)=>{
    console.log("user processed:",user);
    next(user, (user)=>{
      console.log("final user object",user)
    })
  })
});

// PROMISES to avoid callback hell

// SINGLE PROMISE
const namaz = function(name){
  return new Promise((resolve,reject)=>{
    setTimeout(() => {
      if(name==="perform"){
        resolve(name.toUpperCase())
      } else if (name==="pending"){
        resolve(name)
      } else if(name === "waiting") {
        resolve(name)
      }else{
        reject(name)
      }
    }, 1000);
  })
}

namaz("not bother").then((per)=>{
  console.log("my prayer is:" + per)
}).catch((ner)=>{
  console.log("not a valid entry:" + ner)
});

// DOUBLE PROMISE FUNCTION

const azan = function(call){
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(call==="called"){
        res(call)
      }else if(call ==="beginning"){
        res(call)
      }else if(call ==="ending"){
        res(call)
      }else{
        rej(call)
      }
    }, 1000);
  })
}
/**
 *  Determine the prayer action based on the current prayer state.
 *
* @param {"started"|"engaged"|"ended"} stand - The current prayer state.
* @returns {Promise<string>} A promise that resolves to a message describing the action,
* or rejects if the state is invalid.
 */
const whatDone = function(stand){
  return new Promise((res,rej)=>{
    if(stand==="started"){
      let act = "i am standing for prayer."
      res(act)
    }else if(stand === "engaged"){
      let act = "i am engaged in prayer."
      res(act)
    }else if(stand === "ended"){
      let act = "i have ended my prayer."
      res(act)
    } else{
      rej(stand)
    }
  })
}
azan("ending").then((call)=>{
  console.log("azan is:" + call)
  return whatDone("ended").then((stand)=>{
    console.log(` azan is ${call} and my action: ${stand}`);
  })
}).catch((err)=>{
  console.log("not a valid call.")
});

// THREE FUNCTIONS PROMISE CHAIN

const Azan = function(call){
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(call==="called" || call ==="beginning" || call ==="ending" ){
        res(call)
      }else{
        rej(call)
      }
    }, 1000);
  })
}
const Namaz = function(stand){
  return new Promise((res,rej)=>{
    if(stand==="started"){
      res("i am standing for prayer.")
    }else if(stand === "engaged"){
      res("i am engaged in prayer.")
    }else if(stand === "ended"){
      res("i have ended my prayer.")
    } else{
      rej(stand)
    }
  })
}

const Dua = function(stand){
  return new Promise((res,rej)=>{
      if(stand.includes("ended")){
        res("I am now preparing for Dua.")
      }else{
        rej("invalid input.")
      }
  })
}
Azan("ending")
.then((call)=>{
  console.log("azan is:" + call)
  return Namaz("started").then((stand)=>({call,stand}));
  })
  .then(({call,stand})=>{
    console.log(` azan is ${call} and my action: ${stand}`);
    return Dua(stand);
    })
    .then((dua)=>{
      console.log(`${dua}`);
      })
      .catch((err)=>{
        console.log(`not a valid call.${err}`)
        });

        // ASYNC AWAIT SECTION
        // FUNCTION 1
const planning1 = function(clb){
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(clb === "prototyping"){
        res(clb)
      }else{
      rej(clb);
      }
    }, 1000);
  })
}

const run1 = async ()=>{
  try {
    const project = await planning1("prototyping")
  console.log(project)
  } catch (err) {
    console.log(err)
  }
  
};
run1();

// 2 FUNCTIONS ASYNC AWAIT

const planning = (plan)=>{
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(plan==="proto" || plan === "algo" || plan === "mindMap"){
        res(plan)
      }else{
        rej(plan)
      }
    },200);
  })
};

const execution = (execute,plan)=>{
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(execute === "pass"){
        console.log(` our project is at stage:${plan}`);
        res(execute);
      }else{
        rej(execute);
      }
    }, 200);
  })
}
const run2 = async ()=>{
  try {
    const plan = await planning("proto");
    const execute = await execution("pass",plan)
     console.log(plan);
     console.log(execute);
  } catch (err) {
    console.log(err)
  }
  
}
run2();

// THREE CHAINABLE FUNCTIONS IN ASYNC AWAIT

const plan = (plan)=>{
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(plan==="proto" || plan === "algo" || plan === "mindMap"){
        res(plan)
      }else{
        rej(plan)
      }
    },200);
  })
};

const exe = (execute,plan)=>{
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(execute === "pass"){
        console.log(` our project is at stage:${plan}`);
        res(execute);
      }else{
        rej(execute);
      }
    }, 200);
  })
};
const result = (plan,exe,result)=>{
  return new Promise((res,rej)=>{
    setTimeout(() => {
      if(plan && result === "success"){
        res(result)
      }else{
        rej(exe)
      }
    }, 120);
  })
}
const run3 = async ()=>{
  try {
    const plans = await plan("proto");
    const execute = await exe("pass",plans);
    const results = await result("alg","pass","success",)
     console.log(plans);
     console.log(execute);
     console.log(results);
  } catch (err) {
    console.log(err)
  }
  
}
run3();

// ES6
// rest parameters

function calculateTotal(...numbers){
  let sum=0;
  for(num of numbers){
    sum += num;
  }
  return sum;
}

const total = calculateTotal(3,5,6,7,4,2,0);
total;
// rest parameter with other parameter
function calculate(factor,...values){
  return values.map(val=>val**factor)
};

const res = calculate(2,3,4,5,6,9,8);
res;

// spread syntax (opposite of rest parameters)
function spread(a,b,c,d){
  return (a+b+c+d);
};
const numb = [1,3,7,8]
const spreadResult = spread(...numb);
spreadResult;
// destructuring arrays and objects.
