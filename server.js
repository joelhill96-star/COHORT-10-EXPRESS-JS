// Step 1: Import the express module
const express =require('express');

// Step 2: Create an express application instance
const app = express();

// Step 3: Create a route handler for GET request to /
app.get('/', function(req, res) {
res.send('Ndewo nu ooo! Welcome to express.js');

});

// Step 4: Start Listening on port 5555
const port = 5555;
app.listen(port, function(){
    console.log('server is listening on http://localhost:${port}')

});

// Stimulated in memory database
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com'},
    {ide: 1, name: 'Bob', email: 'bob@example.com'},
]

//Get all users
app.get('/users',(req, res)=>{
    res.status(200).json(users);
});

//GET a single user by ID
app.get('/users/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const user = users.find(u=> u.id === id);

    if (!user) {
        return res.status(404). json({error: 'User not found'})
    }
    res.status(200).json(user);
});