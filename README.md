// app.get("/testListing", async (req, res)=> {
//    let sampleListing = new Listing({
//     title: "My New Villa",
//     description : "By the Beach",
//     price: 1200,
//     location: "Calangute, Goa",
//     country:"Bharat",
//    });

//    await sampleListing.save();
//    console.log("sample was saved");
//    res.send("successful testing")

// })

7 september 2025 working on ejs part in app.js

what is ejs mate?

<nav class="navbar navbar-expand-md bg-body-light"> make the screen nav expandeble
ria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"

      <!-- This is the incorrect link -->
<a class="nav-link" href="/listings/new.ejs">Add new Listings</a> 
This link tells the browser to go to the literal file path /listings/new.ejs. When your server receives this request, it matches the general "Show" route (/listings/:id) and mistakenly thinks that "new.ejs" is the ID of a listing. This causes the CastError you're seeing.

  color: #222222 !important;


  error in new.ejs file a simple error due to white spacing
  Of course, mate.

The required attribute is not working on your <textarea> because there is whitespace (a newline and some spaces) between your opening <textarea> and closing </textarea> tags.

Here's your code:

HTML

<textarea
    name="listing[description]"
    class="form-control"
    type="text"
    required
>
</textarea>
The browser sees that empty space as content. 
To the browser, the field isn't empty, so it thinks the required condition has been met, and the validation passes.
Input fields don't have this problem because they don't have separate opening and closing tags.

8 september 2025 working on custom errors
custom Async : uitls
used the next(), and make defined the wrapasync function in the utils folder 
  " Custom Express Error" crearting to get the default error.

  <!-- <p> <%= err.stack  %></p> -->
<!-- <%= err.message %> -->
<!-- trace the error it gives not well defined
stack   it gives a complete information -->
  installing the " joi " package which is used for schema validations


  11 september
  Mongo pull opertaor

  12 september 2025
  express Router: Express routers are a way to organize your express applications such that our primary app.js file does not become bloated.
  const express = express.Router();
  Restructuring Reviews
  app.Use("/listings/:id/reviews", reviews);
  router = express.Router({mergeParam: true}):  which will merge the params

Cookies : web Cookies
HTTP cookies are the small blocks of data created by the web server
while a user is browsing a website and placed on the users computer or other device by the 
user wev browser
npm i cookie-parser
signed cookies:

Authenticate
register
20 september 
starbility.css prviding the re- styling to the ratong component.
https://github.com/LunarLogic/starability

2.) Image upload functionality
Manipulating Form :-   enctype = "multipart/form-data";
using Multer package:-
it is a js middleware for handling multipart/form data which is 
primaraiy used for uploading files.
npm i multer
Cloud stepUp :
using the Cloudinary & .env file :- used to store the enviroment variables/credentials.
dotenv: Dotenv is a zero dependency module that loads enviroment variables from a .env file into 
process.env. Storing configuration in the enviroment separate form code is based on.
Store files:
Multer Store Cloudinary
npm i Cloudinary multer-storage-Cloudinary
npm install multer-storage-cloudinary

21 september 2025;
blur the image : add e_blur:300

22 september 2025
mapbox.com :- for maps api
Mapbox GL JS is a client-side JavaScript library for building web maps and web applications with Mapbox's modern mapping technology.
You can use Mapbox GL JS to display Mapbox maps in a web browser or client, add user interactivity, and customize the map experience in your application.

23 september
Geocoding : Geocoding is the process of converting(like a street address)into geographic cootdinates
(like latitude and longitude)  which you can you use to place markers on a map, or position the map.

@mapbox/mapbox-sdk : github repostiry
 npm install @mapbox/mapbox-sdk
25 september
 Storing Coordinates: GeoJson
 the most simple structure in GeoJson is a point. Below is an example point representing the appromimate
 location of San Franciso.
  .tax-toggle {
    border: 1px solid;
    border-radius: 1rem;
    height: 2.5rem;
    padding: 1rem;
    margin-left: 3rem;
    align-items: center;
  }
 26 september
  npm i connect-mongo : for storing the data of the user sessions and cookies related information.
  crypto: enum :- to store the information in a encripted form.
  touchAfter : is used to store the cookies for the limited period of time. 
 render the project on :- render 
   "engines": {
    "node": "v24.4.1"
  },
  ALways do so that it will wont make problem when the project is been deployed.

  "chnages made during the deployment":-
  1. app.js -> secrect : push it into the .env file