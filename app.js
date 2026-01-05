if(process.env.NODE_ENV !="production"){
require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user");

const listingRouter = require("./routes/listings");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

// const MONGO_URL = "mongodb://127.0.0.1:27017/PARIKRMA";
const dbUrl = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));


const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret:process.env.SECRECT,
  },
  touchAfter:24 * 3600,
});

store.on("error", ()=> {
  console.log("ERROR STORE In MONGO SESSION STORE", err);
})
const sessionOptions = {
  store,
  secret: process.env.SECRECT,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge:7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  }
};




// app.get("/", (req, res) => {
//   res.send("Hi, I am post");
// });



app.use(session(sessionOptions));
app.use(flash());

//     Passport Authenticaion Part
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

// SerializeUser: generates a function that is used by Passport to serialize users into sessions
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res, next)=> {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
})

// Demo User:
// app.get("/demouser", async(req,res)=> {
//   let fakeuser = new User({
//     email: "student@gmail.com",
//     username:"khushi-suar",
//   });
//   let registerUser= await User.register(fakeuser, "helloworld!!");
//   res.send(registerUser);
// })


// Express Router
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);




//     Error 404!
app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page not Found"));
});

//                 REsponse
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { message });
  // res.status(statusCode).send(message)
});

app.listen(8000, () => {
  console.log("server is connected sucessfully!! to port 8000");
});
