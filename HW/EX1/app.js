/*
 * Programmers: Zahra Halaby
 *
 * DESCRIPTION:
 * This program creates an Express.js web server that displays
 * different HTML content according to the requested URL.
 *
 * Routes starting with /users display the Users Page.
 * All other routes display the Home Page.
 *
 * Two additional middleware functions add "Hello1" and "Hello2"
 * to the HTML response for every route.
 */

// Import Express and create the application
const express = require('express');
const app = express();


/*
 * DESCRIPTION:
 * Sets the response content type to HTML, adds "Hello1"
 * to the response, and continues to the next middleware.
 * INPUT: req, res, next - request, response and next middleware.
 * OUTPUT: None.
 */
const hello1 = (req, res, next) => {
    res.setHeader("Content-Type", "text/html");
    res.write("<h2>Hello1</h2>");
    next();
};


/*
* Adds "Hello2" to the response and continues to the next middleware.
 * INPUT: req, res, next - request, response and next middleware.
 * OUTPUT: None.
 */
const hello2 = (req, res, next) => {
    res.write("<h2>Hello2</h2>");
    next();
};


/*
 * Handles requests to /users and its subpaths.
 * Executes hello1 and hello2 before displaying the Users Page.
 * INPUT: req, res - request and response objects.
 * OUTPUT: None, sends HTML to the browser.
 */
app.use("/users", hello1, hello2, (req, res) => {

    // Display the users page and end the response
    res.write(`
        <h1>Users Page</h1>
        <p>Any route that starts with /users</p>
    `);
    res.end();
});


/*
 * Handles all other routes that were not handled previously.
 * Executes hello1 and hello2 before displaying the Home Page.
 * INPUT: req, res - request and response objects.
 * OUTPUT: None, sends HTML to the browser.
 */
app.use("/", hello1, hello2, (req, res) => {

    // Display the home page and end the response
    res.write(`
        <h1>Home Page</h1>
        <p>Any other route</p>
    `);
    res.end();
});


/*
 * Starts the Express server on port 3000 and prints
 * a confirmation message when the server starts listening.
 */
app.listen(3000, () => {
    console.log("Server running on port 3000");
});