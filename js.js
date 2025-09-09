const pi = 3.14;
console.log(!!pi); // expected output: 3.14
const message = "Hello, World!";
console.log(!!message); // expected output: "Hello, World!"
const isBaked = false;
console.log(isBaked); // expected output: true
let reservation = null;
console.log(!!reservation);
let myName;
console.log(myName); // expected output: undefined
// const id = Symbol('id');
// console.log(id);
const messag = "Hello, I am Khizer. I am a web developer.!";
console.log(messag.length);
let see = messag.slice('6', '19');
console.log(see.repeat(3));
let seed = messag.split(' ');
console.log ((seed.reverse()).join(' '));

console.log(messag.toUpperCase());
console.log(messag.toLowerCase());
console.log(messag.toLocaleLowerCase());
const email = " khizer_23@gmail.com ";
console.log(email.trim());
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
console.log(months[5]);
months[5] = "June";
console.log(months);
console.log(months.length);
let cons = 'khizer';
const arr = ['april', {name: 'khizer'}, 2023, null, undefined, function(){ return 2}, true];

for(let i=5; i<arr.length; i++){
  let func = arr[5];
    console.log(func());
}
const person = arr[5]();
person;
let newItem = 'three'
arr.push(newItem);
let result = arr.pop();
result

arr.unshift("FIRST");
arr
let first = arr.shift();
first
arr.splice(2,3,"new",4,"23");
arr
let slice = arr.slice(2,5);
arr
let newItems = [1,2,3,4];
let final = arr.concat(newItems);
let index=final.lastIndexOf(true);
index
const foundMonth = months.find(month => month.startsWith('J'));
foundMonth
const allMonths = months.filter(month => month.startsWith('J'));
allMonths
let month = allMonths.findIndex(month => month === 'June');
month
let sortedMonths = months.sort();
sortedMonths
let names = ['khizer', 'ali', 'ahmed', 'usman'];
let reversedNames = names.reverse();
reversedNames
const stringed = reversedNames.join('~');
stringed
months
let starNames = names.forEach((name,index)=>{console.log(`${index}: **${name}**`)});
function logArrayElements(element, index) {
  console.log(`${index}:${element}`);
}
names.forEach(logArrayElements);
let numbers = [1,2,3,4,5];
let sum = 0;
numbers.forEach((number)=> { 
  sum += number;
});
sum
const inventory = [
  { name: 'apples', quantity: 2, price: 3.00, onSale: true ,},
  { name: 'bananas', quantity: 0,details: {price: 1.00, onSale: false }},
  { name: 'cherries', quantity: 5, price: 5.00, onSale: true },
];
let items = inventory.map((item)=> item.quantity*2)[2];
items
let second = items*3;
second
inventory
emptyStock = inventory.filter((item)=>{
  if(item.quantity===0) return item;})
emptyStock;
emptyStock.forEach((item)=>{console.log(item.details.price)});

const daskaAeos = [
  {name:"khizer",markaz:"bambanwala",schools:6,residence:"daska"},
  {name:"ali",markaz:"bhallowali",schools:4,residence:"bhallowali"},
  {name:"khizer",markaz:"city",schools:5,residence:"daska"},
  {name:"usman",markaz:"saddar",schools:3,residence:"daska"},
];
const searchingAeos = {
  name: "khizer",
  residence: "daska"
}
const searchedAeos = daskaAeos.filter((aeo)=>{
  return (searchingAeos.name === aeo.name && searchingAeos.residence === aeo.residence);
})
console.log(searchedAeos[0].markaz);
let totalSchool = searchedAeos.reduce((total, aeo) => total + aeo.schools, 0);
totalSchool;
searchedAeos.forEach((aeo)=>{console.log(typeof(aeo))});

let totalSchools = daskaAeos.reduce((total, aeo) => total + aeo.schools, 0);
totalSchools;
const Person = {
  firstName: "Khizer",
  lastName: "Ali",
  age: 23,
  car:{
    type:"Fiat",
    model:"500",
    color:"white"
  },
}
console.log(Person.age);
console.log(Person['car']['model']);



function Car(make, model, year, color) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.color = color;
  this.displayCar = () => {
    return `My car is a ${this.make} ${this.model} (${this.year}), color: ${this.color}.`;
  };
}
const myCar = new Car("Ertiga", "Suzuki", 2023, "Black");
myCar
console.log(myCar.displayCar());

const role = {
  title: "Developer",
  department: "IT",
  isOpen: true,
  describeRole: function() {
    const status = this.isOpen ? "is open for application" : "is closed for application";
    return `The role is ${this.title} in the ${this.department} department for apply ${status}.`;
  }
};

const values = Object.values(role);
const designer = Object.create(role);
designer.title = "Designer";
// designer.department = "Creative";
// designer.isOpen = false;
console.log(designer.describeRole());
const object = {
  name: "khizer",
  age: 23,
  city: "daska"
};
const property = {
  category:"house",
  type:"villa",
  price:5000000
};
const combinedInfo = Object.assign({}, object, property);
combinedInfo;
const keys = Object.keys(object);
const value = Object.values(object);
keys.forEach((key) => {
  console.log(`${key}: ${object[key]}`);
});
value.forEach((val) => {
  console.log(val);
});
const entries = Object.entries(object);
entries
let r =entries.join(' || ');
r
entries.forEach(([key, val]) => {
  console.log(`${key}: ${val}`);
});

const settings = {
  theme: "dark",
  notifications: true,
  autoSave: false
};
Object.freeze(settings);
settings.theme = "light"; // This will not change the theme property
console.log(settings.theme); // Output: "dark"
settings.newProp = "new"; // This will not add a new property

const account = {
  username: "khizer_23",
  password: "securePassword123",
  email: "khizer@devexp.com"
};
Object.seal(account);
account.password = "newPassword456"; // This will change the password property
account.status = "active"; // This will not add a new property
console.log(account);
const proto = [1,2,3];
let typ = Object.getPrototypeOf(account)=== Object.prototype;
typ
const outer = ()=>{
  const outerscope = "outer scope";
  const inner = ()=>{
    const innerscope = "inner scope";
    console.log(outerscope);
    console.log(innerscope);
  }
  // inner();
  return inner;
};
const innerFn = outer();
innerFn()
// outer()
const animals = ['cat', 'dog', 'elephant'];
const copiedAnimals = animals;
animals.push('tiger');
console.log('Original array:', animals); // Output: ['cat', 'dog', 'elephant', 'tiger']
console.log('Copied array:', copiedAnimals); // Output: ['cat', 'dog', 'elephant', 'tiger']

const parson = {
  name: 'khizer',
  age: 23,};
  const copiedParson = parson;
  copiedParson.age = 24;
  copiedParson
parson;

const numb = [1,2,3,4,5];
const newNumb = [0,...numb,6,7,8]; //spread operator for shsllow clone
console.log(...numb);
newNumb.push(6);
numb
newNumb;
const copNumb = numb;
console.log(numb === copNumb);

const slicedNumb = numb.slice(); //shallow clone
slicedNumb.push(6);
slicedNumb.shift();
slicedNumb.pop();
slicedNumb.push(23);
slicedNumb.unshift(0,8,9,67);
slicedNumb;

const obj = {a:1, b:2, c:3};
const copiedObj = {e:7,...obj,d:7}; //shallow clone
copiedObj.b = 5;
obj
copiedObj

const objAssigned = Object.assign({}, obj); //shallow clone
objAssigned.c = 6;
obj
objAssigned;
const users = [
  {
    "name": "Khizer",
    "age": 23,
    "skills": ["JavaScript", "HTML", "CSS"],
    "address": {
      "city": "Daska",
      "country": "Pakistan",
      "post":{
        "code": null,
        // [id]:Symbol={id:123},
        "area": "Bambanwala",
        "street":()=>{return "Street 1"}
      }
    },
    "isDeveloper": true
  },
  {
    "name": "Ali",
    "age": 25,
    "skills": ["Python", "Django"],
    "address": {
      "city": "Lahore",
      "country": "Pakistan"
    },
    "isDeveloper": false
  },
  {
    "name": "Usman",
    "age": 22,
    "skills": ["Java", "Spring"],
    "address": {
      "city": "Karachi",
      "country": "Pakistan"
    },
    "isDeveloper": true
  }
];

const plainUser = JSON.parse(JSON.stringify(users[0])); // Deep clone
plainUser
// Practice accessing and modifying users
users.forEach((user)=>console.log(user.name));
const skils = users.map((user)=>user.skills);
console.log(skils[1][0]);
const adres = users.map((user)=>user.address);
console.log(adres[0].country);
const newUsers = users.filter((user)=> user.isDeveloper);
console.log(newUsers[0].skills)

// JSON Practice
const jsonString = JSON.stringify(users[0], null, 2);
console.log(jsonString);
const stringifiedUser = JSON.stringify(users[0]);
console.log(stringifiedUser);
const parsedUser = JSON.parse(stringifiedUser);
console.log(parsedUser); // Output: Ali

// CLASS
class Khizer {
  constructor(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
  }
  greet() {
    return `Hello, my name is ${this.name}, I'm ${this.age} years old from ${this.city}.`;
  }
}

let person1 = new Khizer("Khizer", 23, "Daska");
person1
console.log(person1.greet());

// FUNCTION CONSTRUCTOR
function Hayat(name, age, city) {
  this.name = name;
  this.age = age;
  this.city = city;
  this.greet = function() {
    return `Hello, my name is ${this.name}, I'm ${this.age} years old from ${this.city}.`;
  };
}

let person2 = new Hayat("Ali", 25, "Lahore");
person2
console.log(person2.greet());

// ASYNCHORONOUS JS callbacks
// CALLBACK HELL 1 function

const fetchUser = (username,callback) => {
  setTimeout(() => {
    console.log("now we have the user.");
    callback({user: username});
  },2000);
}
fetchUser("khizer_23",(user)=>{
  console.log("user name is: "+ user.user);
})
// CALLBACK HELL 2 functions
const fetchUser2 = (username,callback) => {
  setTimeout(() => {
    console.log("now we have the user.");
    callback({user: username});
  },2000);
}
const fetchPhotos = (username,callback) => {
  setTimeout(() => {
    console.log(`now we have the photos of ${username.user}`);
    callback(['photo1','photo2','photo3']);
  },2000);

}
fetchUser2("khizer_2",(username)=>{
  console.log("user name is: "+ username.user);
  fetchPhotos(username,(userphotos)=>{
    console.log("photos are: "+ userphotos);
  })
});
// CALLBACK HELL 3 functions

const fetchUser3 = (username,callback) => {
  setTimeout(() => {
    console.log("now we have the user.");
    callback({user: username});
  },2000);
}
const fetchPhotos3 = (username,callback) => {
  setTimeout(() => {
    console.log(`now we have the photos of ${username.user}`);
    callback(['photo1','photo2','photo3']);
  },2000);
}
const fetchPhotoDetails = (photo,callback) => {
  setTimeout(() => {
    console.log('now we have the details');
    callback("details...")
  },2000)
}
fetchUser3("khizer_3",(username)=>{
  console.log("user name is: "+ username.user);
  fetchPhotos3(username,(userphotos)=>{
    console.log("photos are: "+ userphotos);
    fetchPhotoDetails(userphotos[0],(details)=>{
      console.log("photo details: "+ details);
      })
    })
  });

  // PROMISE
const fetchUserPromise = (username) => {
  return new Promise((resolve)=>{
    setTimeout(() => {
      console.log("now we have the user.");
        resolve(username);
    },2000);
  })
}
fetchUserPromise("khizer_23").then((user)=>{
  console.log("user name is: "+ user);
});
// PROMISE of 2 FUNCTIONS
const fetchUser2Promise = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("now we have the user.");
      resolve(username); // resolve with username
    }, 2000);
  });
};

const fetchPhotosPromise = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`now we have the photos of ${username}`);
      resolve(['photo1', 'photo2', 'photo3']); // resolve with photos
    }, 2000);
  });
};

fetchUser2Promise("khizer_2")
  .then((username) => {
    // pass both username and photos forward
    return fetchPhotosPromise(username).then((photos) => {
      return { username, photos };
    });
  })
  .then(({ username, photos }) => {
    console.log(`user ${username} has photos ${photos}`);
  });

// PROMISE of 3 FUNCTIONS
const fetchUser3Promise = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("now we have the user.");
      resolve(username); // resolve with username
    }, 2000);
  });
};

const fetchPhotosPromise3 = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`now we have the photos of ${username}`);
      resolve(['photo1', 'photo2', 'photo3']); // resolve with photos
    }, 2000);
  });
};

const fetchPhotoDetails3 = (photo) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`now we have the details of ${photo}`);
      resolve("details..."); // ✅ use resolve instead of callback
    }, 2000);
  });
};

fetchUser3Promise("khizer_3")
  .then((username) => {
    return fetchPhotosPromise3(username).then((photos) => {
      return { username, photos }; // return both
    });
  })
  .then(({ username, photos }) => {
    return fetchPhotoDetails3(photos[0]).then((details) => {
      return { username, photos, details }; // return everything forward
    });
  })
  .then(({ username, photos, details }) => {
    console.log(`user ${username} has photos ${photos} and first photo details: ${details}`);
  });

  // ASYNC AWAIT 1 FUNCTION

  const fetchUserAsync = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("now we have the user.");
      resolve(username);
    }, 2000);
  });
};

const run = async () => {
  try {
    const user = await fetchUserAsync("khizer_23");
    console.log("user name is: " + user);
  } catch (err) {
    console.error("Something went wrong:", err);
  }
};

run();

// ASYNC AWAIT 2 FUNCTIONS
const fetchUser2Async = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("now we have the user.");
      resolve(username); // resolve with username
    }, 2000);
  });
};

const fetchPhotosAsync = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`now we have the photos of ${username}`);
      resolve(['photo1', 'photo2', 'photo3']); // resolve with photos
    }, 2000);
  });
};

const run2 = async () => {
  try {
    const username = await fetchUser2Async("khizer_2"); // wait for user
    const photos = await fetchPhotosAsync(username);    // wait for photos

    console.log(`user ${username} has photos ${photos}`);
  } catch (err) {
    console.error("Something went wrong:", err);
  }
};

run2();
// ASYNC AWAIT 3 FUNCTIONS

const fetchUser3Async = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("now we have the user.");
      resolve(username); // resolve with username
    }, 2000);
  });
};

const fetchPhotos3Async = (username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`now we have the photos of ${username}`);
      resolve(['photo1', 'photo2', 'photo3']); // resolve with photos
    }, 2000);
  });
};

const fetchPhotoDetails3Async = (photo) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`now we have the details of ${photo}`);
      resolve("details..."); // ✅ use resolve
    }, 2000);
  });
};

// ✅ Async/Await function
const run3 = async () => {
  try {
    const username = await fetchUser3Async("khizer_3");   // wait for user
    const photos = await fetchPhotos3Async(username);     // wait for photos
    const details = await fetchPhotoDetails3Async(photos[0]);    // wait for details of first photo

    console.log(`user ${username} has photos ${photos} and first photo details: ${details}`);
  } catch (err) {
    console.error("Something went wrong:", err);
  }
};

run3();
