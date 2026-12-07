// npm i chalk

// -------------------------------------------------

/* import chalk from 'chalk';
console.log(chalk.blue('Hello'));
console.log(chalk.red.bold('Hello'));
console.log(chalk.green.bold.underline('Hello')); */

//--------------------------------------------------

/*const path = require ('path')
console.log(__dirname) // prints C:\Users\RUDRAKSH\Desktop\backendH
console.log(path.join(__dirname,'index.js')) //prints C:\Users\RUDRAKSH\Desktop\backendH\index.js*/

//-------------------------------------------------

/*
! assignment 1 !
*/

/*
const fs = require ('fs')
const {Command} = require('commander')
const program = new Command()

program.name('counter').description('helllo').version("0.8.0");
program.command('count').description('count num of lines').argument('<file>','file to count').action((file)=>{
  fs.readFile(file,'utf8',(err,data)=>{
    if(err){
      console.log(err);
    }
    else{
      const lines = data.split('/n').length;
      console.log(`there are ${lines} lines in ${file}`)
    }
  })
})

program.parse();
*/

//-------------------------------------------------

/*const express = require("express");

const app = express();

//route handler

app.get("/", function (req, res) {
  res.send("hello");
});

app.get("/hello", function (req, res) {
  res.send("hello hello");
});


app.listen(3000); //which port */

//-------------------------------------------------

/*const express = require("express");

function calculatedSum(n) {
  let ans = 0;
  for (let i = 1; i <= n; i++) {
    ans += i;
  }
  return ans;
}

const app = express();

app.get("/", function (req, res) {
  const n = req.query.n;
  const ans = calculatedSum(n);
  res.send(ans.toString());
});

app.listen(3000);*/

//-------------------------------------------------

/* const express = require("express");
const app = express();

var users = [
  {
    name: "first",
    kidneys: [
      {
        healthy: false,
      },
    ],
  },
];

app.use(express.json())

app.get("/", function (req, res) {
  const firstKidney = users[0].kidneys;
  const numberOfKidneys = firstKidney.length;

  let numberOfHealthyKidneys = 0;

  for (let i = 0; i < firstKidney.length; i++) {
    if (firstKidney[i].healthy) {
      numberOfHealthyKidneys += 1;
    }
  }

  const numberOfUnhealthyKidneys = numberOfKidneys - numberOfHealthyKidneys;

  res.json({
    numberOfKidneys,
    numberOfHealthyKidneys,
    numberOfUnhealthyKidneys,
  });
});

app.post("/", function (req, res) {
  const isHealthy = req.body.isHealthy;
  users[0].kidneys.push({
    healthy:isHealthy
  })
  res.json({
    msg: "done"
  })
});

app.put("/", function (req, res) {
for(let i = 0;i<users[0].kidneys.length;i++){
  users[0].kidneys[i].healthy = true;
}
res.json({})
});

app.delete("/", function (req, res) {
const newKidneys = [];
for(let i = 0;i<users[0].kidneys.length;i++){
 if (users[0].kidneys[i].healthy)
 {
  newKidneys.push({
    healthy:true,
  })
}
}
users[0].kidneys = newKidneys;
res.json({
  msg: "done"
})
});

app.listen(3000);  */

//-------------------------------------------------

/*
const express = require("express");

const app = express();

function isOldEnough(age) {
  if (age >= 15) {
    return true;
  } else {
    return false;
  }
}

app.get("/hello", function (req, res) {
  if (isOldEnough(req.query.age)) {
    res.json({
      msg: "success",
    });
  } else {
    res.status(411).json({
      msg: "nuh uh",
    });
  }
});

app.get("/hello2", function (req, res) {
  if (isOldEnough(req.query.age)) {
    res.json({
      msg: "success",
    });
  } else {
    res.status(411).json({
      msg: "nuh uh",
    });
  }
});

app.listen(3000);
*/

//using middle ware

/* const express = require("express");

const app = express();

function isOldEnoughMiddleware(req, res, next) {
  const age = req.query.age;
  if (age >= 15) {
    next();
  } else {
    res.json({
      msg: "nuh-uh",
    });
  }
}

app.use(isOldEnoughMiddleware) //instead of passing it individually // triggers for those who are below this app/.use

app.get("/hello", isOldEnoughMiddleware, function (req, res) {
  res.json({
    msg: "success",
  });
});

app.get("/hello2", isOldEnoughMiddleware, function (req, res) {
  res.json({
    msg: "success x2",
  });
});

app.listen(3000); */

//-------------------------------------------------

/* 
!assignment!
*/

/* const express = require("express");

const app = express();

let requestCount = 0;

app.use(function(req,res,next)
{
  requestCount = requestCount + 1;
  next(); 
})

app.get('/user',function(res,req){
  res.statusCode(200).json({name:"john"})
})

app.post('/user',function(res,req){
  res.statusCode(200).json({msg:"hello ji"})
})

app.get('/requestCount',function(res,req){
  res.statusCode(200).json({requestCount})
})

app.listen(3000); */

//-------------------------------------------------

/* 
 !assignment ratelimmiter!
 */

/*const express = require("express");

const app = express();

let numberOfRequestsForUser = {};
serInterval(() => {
  numberOfRequestsForUser = {};
}, 1000);

app.use(function (req, res, next) {
  const userId = req.headers["user-id"];
  if (numberOfRequestsForUser[userId]) {
    numberOfRequestsForUser[userId] = numberOfRequestsForUser[userId] + 1;
    if (numberOfRequestsForUser[userId] > 5) {
      res.status(404).send("no");
    } else {
      next();
    }
  } else {
    numberOfRequestsForUser[userId] = 1;
    next();
  }
});
*/

//-------------------------------------------------

/* 
!assignment! errorCount
*/

/* const request = require('supertest');
const asssert = require('assert');
const express = require("express");

const app = express();

let errorCount = 0;

app.get('/user',function(req,res)
{
  throw new Error("user not found");
  res.status(200).json({name : 'john'})
})

app.post('/user',function(req,res)
{
  throw new Error("user not found");
  res.status(200).json({msg : 'dummy user'})
})

app.get('/errorCount',function(req,res)
{
  throw new Error("user not found");
  res.status(200).json({errorCount})
})

--error middleware--

app.use(function(err,req,res,next){
res.status(404).send({})
errorCount = errorCount + 1;
})

app.listen(3000); */

//-------------------------------------------------

/* const express = require("express");

const app = express();

app.get("/sum", function (req, res) {
  const a = parseInt(req.query.a);
  const b = parseInt(req.query.b);

  res.json({
 answer :  a+b
  });
});

app.get("/multiply", function (req, res) {
  const c = parseInt(req.query.c);
  const d = parseInt(req.query.d);

  res.json({
    answer: c * d,
  });
});


app.get("/sum/:e/:f", function (req, res) {
  const e = parseInt(req.params.e);
  const f = parseInt(req.params.f);

  res.json({
 answer :  e+f
  });
});
app.listen(3000); */

//-------------------------------------------------

/*const express = require("express");
const app = express();

let requestCount = 0;

function requestIncrease(req, res, next) {
  requestCount = requestCount + 1;
  console.log(`request number : ${requestCount}`);
  req.requestCount = requestCount;
  next(); 
}

app.use(requestIncrease);

app.get("/sum", function (req, res) {
  const a = parseInt(req.query.a);
  const b = parseInt(req.query.b);

  res.json({
    answer: a + b,
    count: req.requestCount,
  });
});

app.get("/multiply", function (req, res) {
  const c = parseInt(req.query.c);
  const d = parseInt(req.query.d);

  res.json({
    answer: c * d,
    count: req.requestCount,
  });
});

app.listen(3000);*/

//-------------------------------------------------

/*
!assignment middleware
*/
/* const express = require("express");

const app = express();

function middleware(req,res,next)
{
  console.log("method is " + req.method)
  console.log("Host is" + req.hostname)
   console.log("Route is" + req.url)
  console.log(new Date())

  next();
}

app.use(middleware);

app.get("/sum", function (req, res) {
  const a = parseInt(req.query.a);
  const b = parseInt(req.query.b);

  res.json({
 answer :  a+b
  });
});

app.get("/multiply", function (req, res) {
  const a = parseInt(req.query.a);
  const b = parseInt(req.query.b);

  res.json({
    answer: a * b,
  });
});


app.get("/divide", function (req, res) {
  const a = parseInt(req.params.a);
  const b = parseInt(req.params.b);

  res.json({
 answer :  a/b
  });
});
app.listen(3000); */

//-------------------------------------------------

/*const express = require("express");

const app = express();

//in express , if u want to send json data , first u have to parse it ,  express.json() is used to parse it or instead of express.json we can use bodyParser.json

const middleware = express.json();
app.use(middleware);

app.post("/sum", function (req, res) {
  const a = parseInt(req.body.a);
  const b = parseInt(req.body.b);

  res.json({
    answer: a + b,
  });
});

app.listen(3000); */

//-------------------------------------------------

/*const cors = require("cors")
const express = require("express");

const app = express();

const middleware = express.json();
app.use(cors(
  {
    domains : ["",""] //particular domains allowed
  }
));
app.use(middleware);

app.post("/sum", function (req, res) {
  const a = parseInt(req.body.a);
  const b = parseInt(req.body.b);

  res.json({
    answer: a + b,
  });
});

app.listen(3000);*/

//-------------------------------------------------

/*const express = require("express");

const app = express();

app.use(express.json());

const users = [];

function generateToken() {
  let options = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  let token = "";
  for (let i = 0; i < 32; i++) {
    token += options[Math.floor(Math.random()) * options.length];
  }

  return token;
}

app.post("/signup", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  if (users.find((u) => u.username === username)) {
    res.json({
      message: "already signed up",
    });
    return;
  }
  if (username.length < 5 || password.length < 8) {
    res.json({
      message: "username small",
    });
    return;
  }
  users.push({
    username: username,
    password: password,
  });
  res.json({
    message: "you are signed up",
  });
});

app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username == username && users[i].password == password) {
      foundUser = users[i];
    }
  }
  if (foundUser) {
    const token = generateToken;
    foundUser.token = token
    res.json({
      message: token,
    });
  }
  else {
    res.status(403).send({
      message : "invalid"
    })
  }
});

app.listen(3000); */

//-------------------------------------------------

/*
const express = require ('express')

const app = express ()

app.use(express.json());

const users = [];

function generateToken() {
  let options = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  let token = "";
  for (let i = 0; i < 32; i++) {
    token += options[Math.floor(Math.random()) * options.length];
  }

  return token;
}

app.post("/signup", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  if (users.find((u) => u.username === username)) {
    res.json({
      message: "already signed up",
    });
    return;
  }
  if (username.length < 5 || password.length < 8) {
    res.json({
      message: "username small",
    });
    return;
  }
  users.push({
    username: username,
    password: password,
  });
  res.json({
    message: "you are signed up",
  });
});

app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username == username && users[i].password == password) {
      foundUser = users[i];
    }
  }
  if (foundUser) {
    const token = generateToken;
    foundUser.token = token
    res.json({
      message: token,
    });
  }
  else {
    res.status(403).send({
      message : "invalid"
    })
  }
});

app.get('/me', function(req,res)
{
  const token = req.headers.token;
  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].token ==token) {
      foundUser = users[i];
    }
  }
    if(foundUser){
    res.json ({
     username: foundUser.username,
    password: foundUser.password,})
  } else { 
    res.status(401).send({
      message : "token invalid"
    })
  }
})

app.listen(3000) */

//-------------------------------------------------

/*
const express = require ('express')
const jwt = require('jsonwebtoken')
const JWT_SECRET = ""
const app = express ()

app.use(express.json());

const users = [];

app.post("/signup", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  if (users.find((u) => u.username === username)) {
    res.json({
      message: "already signed up",
    });
    return;
  }
  if (username.length < 5 || password.length < 8) {
    res.json({
      message: "username small",
    });
    return;
  }
  users.push({
    username: username,
    password: password,
  });
  res.json({
    message: "you are signed up",
  });
});

app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username == username && users[i].password == password) {
      foundUser = users[i];
    }
  }
  if (foundUser) {
    const token = jwt.sign({
      username:username,
    },JWT_SECRET); //convert their username to a jwt
  
    res.json({
      message: token,
    });
  }
  else {
    res.status(403).send({
      message : "invalid"
    })
  }
});

app.get('/me', function(req,res)
{
  const token = req.headers.token;
  const decodedInformation = jwt.verify(token , JWT_SECRET);
  const username = decodedInformation.username;
  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].token ==token) {
      foundUser = users[i];
    }
  }
    if(foundUser){
    res.json ({
     username: foundUser.username,
    password: foundUser.password,})
  } else { 
    res.status(401).send({
      message : "token invalid"
    })
  }
})

app.listen(3000)  */

//-------------------------------------------------

/* const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const JWT_SECRET = "super_secret_jwt_key_123";
const app = express();

app.use(cors());

function logger(req, res, next) {
  console.log(`request came from ${req.method} ${req.url}`);
  next();
}

app.use(express.json(), logger);

const users = [];

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/frontend/index.html");
});

app.post("/signup", function (req, res) {
  const { username, password } = req.body;

  if (users.find((u) => u.username === username)) {
    return res.status(400).json({ message: "Already signed up" });
  }
  if (!username || username.length < 5 || !password || password.length < 8) {
    return res.status(400).json({ message: "Username must be 5+ chars and password 8+ chars" });
  }

  users.push({ username, password });
  res.json({ message: "You are signed up" });
});

app.post("/signin", function (req, res) {
  const { username, password } = req.body;
  const foundUser = users.find((u) => u.username === username && u.password === password);

  if (foundUser) {
    const token = jwt.sign({ username }, JWT_SECRET);
    res.json({ token });
  } else {
    res.status(403).json({ message: "Invalid credentials" });
  }
});

function authMiddleware(req, res, next) {
  const token = req.headers.token;
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const decodedData = jwt.verify(token, JWT_SECRET);
    req.username = decodedData.username;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

app.get("/me", authMiddleware, function (req, res) {
  const foundUser = users.find((u) => u.username === req.username);
  if (foundUser) {
    res.json({
      username: foundUser.username,
      password: foundUser.password,
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));*/

//-------------------------------------------------

/*const jwt = require('jsonwebtoken')

const value = {
  name : 'ruhhdyy',
  accountNumber : 1428

}

const token = jwt.sign(value,'secret')  //creating token

console.log(token)

const  verifiedValue = jwt.verify("eyJhSdUD2wfZgN5jRHEcE6xV7RZrqlc","secret")
console.log(verifiedValue) */

//-------------------------------------------------

/* try { 
  let a;
  console.log(a.length);
  console.log("try block")
}catch(e){
console.log("catch statement")
}
console.log("hi") */

//-------------------------------------------------

/*
!assignment!
*/

/* const jwt = require("jsonwebtoken");
const jwtPassword = "secret";
const zod = require("zod");

const emailSchema = zod.string().email();
const passwordSchema = zod.string().min(6);

function signJwt(username, password) {
  const usernameResponse = emailSchema.safeParse(username);
  const passwordResponse = passwordSchema.safeParse(password);
  if (!usernameResponse.success || !passwordResponse.success) {
    return nulll;
  }
  const signature = jwt.sign(
    {
      username,
    },
    jwtPassword,
  );
}

function decodeJwt(token) {
  const decoded = jwt.decode(token);
  if (decoded) {
    return true;
  } else {
    return false;
  }
}

function verifyJwt(token) {
  try {
    const verified = jwt.verify(token, jwtPassword);
    if (verified) {
      return true;
    } else {
      return false;
    }
  } catch (e) {
    console.log("nope");
  }
} */

//-------------------------------------------------

/* const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const User = newSchema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

const Todo = newSchema({
  userId: ObjectId,
  title: String,
  done: Boolean,
});

const UserModel = mongoose.model("users", User);
const TodoModel = mongoose.model("todo", Todo);

module.exports = {
  UserModel,TodoModel, 
}; */

//-------------------------------------------------

/* const express = require("express");

const {z} = require('zod')

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const JWT_SECRET = "fsregtrhgytuj";

const { UserModel, TodoModel } = require(".db");

mongoose.connect(
  "mongodb+srv://rud_db_user:<pswd >@cluster0.oqxy.mongodb.net/todo",
);

const app = express();

app.use(express.json());

app.post("/signup", async function (req, res) {

const requiredBody = z.object({
email: z.string().min(3).max(100).email(),
  name : z.string().min(3).max(100) ,
  password : z.string().min(3).max(100),
})

//const parseData = requiredBody.parse(req.body)
const parseDataWithSuccess = requiredBody.safeParse(req.body)

if(!parseDataWithSuccess.success){
  res.json({
    message : "incorrect format"
  })
return
}
  
  const email = req.body.email; 
  const password = req.body.password;
  const name = req.body.name;

  let errorThrown = false ;
  try {
    const hashedPassword = await bcrypt.hash(password, 5);

    await UserModel.create({
      email: email,
      password: hashedPassword,
      name: name,
    });
  } catch (e) {
    res.json({
    message: "exists",
  });
  errorThrown = true;
  }
 if(!errorThrown){
   res.json({
    message: "logged in",
  });
 }
});

app.post("/signin", async function (req, res) {
  const email = req.body.email;
  const password = req.body.password;
  const user = await UserModel.findOne({
    email: email,
    password: password,
  });

  if (!user) {
    res.status(403).json({
      message: "dne",
    });
    return;
  }

  const passwrodMatch = await bcrypt.compare(password, user.password);

  if (passwrodMatch) {
    const token = jwt.sign(
      {
        id: user._id.toString(),
      },
      JWT_SECRET,
    );
    res.json({
      token: token,
    });
  } else {
    res.status(403).json({
      message: "incorrect credentials",
    });
  }
});

app.post("/todo", auth, function (req, res) {
  const userId = req.userId;
  const title = req.body.title;
  TodoModel.create({
    title,
    userId,
  });
  res.json({
    userId: userId,
  });
});

app.get("/todos", auth, async function (req, res) {
  const userId = req.userId;
  const todos = await TodoModel.find({
    userId: userId,
  });
  res.json({
    todos,
  });
});

function auth(req, res, next) {
  const token = req.headers.token;
  const decodedData = jwt.verify(token, JWT_SECRET);
  if (decodedData) {
    req.userId = decodedData.userId;
    next();
  } else {
    res.status(403).json({
      message: "incorrect",
    });
  }
}

app.listen(3000); */

//-------------------------------------------------

// const orderSchema = new mongoose.Schema({
//   item: String,
//   user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
// });


const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  purchasedCourses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
});

const CourseSchema = new mongoose.Schema({
  title: String,
  price: Number
});

const User = mongoose.model('User', UserSchema);
const Course = mongoose.model('Course', CourseSchema);