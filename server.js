// Import the Express library (used to create the web server)
const express = require('express');
// Create an instance of an Express application
const app = express();
// Define the port number for the server to listen on
const port = 3000;
// Import the 'path' module (used for working with file and directory paths)
const path = require('path');4
// Import body-parser (used to parse incoming request bodies)
const bodyParser = require('body-parser');
// Middleware: parses URL-encoded bodies (from HTML forms)
app.use(bodyParser.urlencoded({ extended: true }));

// Root route — handles GET requests to the homepage ('/')
app.get('/', (req, res) => {
    res.send('Welcome to Data Respresentation & Querying');
});

// Route to serve the 'index.html' file
// __dirname gives the current directory path
app.get('/index', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route to handle GET requests with query parameters
// Example: /myname?firstname=John&lastname=Doe
app.get('/myname', (req, res)=>{
    // Access query parameters using req.query
    res.send("Hello"+ req.query.firstname + " "+ req.query.lastname);
})

// Route to handle POST requests to /myname
// Example: sent from an HTML form with 'firstname' and 'lastname' fields
app.post('/myname', (req, res)=>{
      // Access form data using req.body (parsed by body-parser)
    res.send("Hi "+req.body.firstname + " " + req.body.lastname);
})

// Example route — responds with a simple message
app.get('whatever',(req, res)=>{
    res.send('Hello from whatever');
})

// API route that returns a JSON object containing a list of movies
app.get('/api/movies', (req, res) => {
       // Create an array of movie objects
    const movies = [
        {
            "Title": "Avengers: Infinity War",
            "Year": "2018",
            "imdbID": "tt4154756",
            "Type": "movie",
            "Poster": "https://example.com/poster1.jpg"
        },
        {
            "Title": "Captain America: Civil War",
            "Year": "2016",
            "imdbID": "tt3498820",
            "Type": "movie",
            "Poster": "https://example.com/poster2.jpg"
        },
        {
            "Title": "World War Z",
            "Year": "2013",
            "imdbID": "tt0816711",
            "Type": "movie",
            "Poster": "https://example.com/poster3.jpg"
        }
    ];
     // Send the movie data back to the client as JSON
    // Note: The key 'asdfsdf' is arbitrary; you might rename it to something meaningful like 'movies'
    res.json({ asdfsdf:movies });
});

// Route with parameters in the URL
// Example: /name/John/Doe
app.get('/name/:myname/:mysname',(req, res)=>{
    const lname = req.params.myname;
    res.send("hello " +req.params.myname+ " " +req.params.myname);
})
// Start the server and listen for connections on the specified port
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});