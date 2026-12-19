// Step 1: Import the express module
const express =require('express');

// Step 2: Create an express application instance
const app = express();

// Step 3: Create a route handler for GET request to /
app.get('/', function(req, res) {
res.send('Ndewo nu ooo! Welcome to express.js');

});

//middleware to parse JSON body
app.use(express.json()); // Required to parse JSON body in POST requests
app.post('/users', (req, res) => {
    const {name, email}= req.body;
    // Validate input
    if (!name || !email) {
        return res.status(400).json({error: 'Name and email are required'});

    }
})
// Create new user object
const newUser = {
    id: users.length + 1,
        name: name,
        email: email,
    };
    users.push(newUser);
    // 201 Created = resource  successfully created
}
// Step 4: Start Listening on port 5555
const port = 5555;
app.listen(port, function(){
    console.log('server is listening on http://localhost:${port}')

});

// Stimulated in memory database
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com'},
    {id: 2, name: 'Bob', email: 'bob@example.com'},
    {id: 3, name: 'Joel', email: 'joel@example.com'},
    {id: 4, name: 'Eze', email: 'eze@example.com'},
    {id: 5, name: 'Chidi', email: 'chidi@example.com'},
    {id: 6, name: 'Ngozi', email: 'nzo@example.com'},
    {id: 7, name: 'Alice', email: 'alice1@example.com'},
    {id: 8, name: 'Bob', email: 'bob2@example.com'},
]

//Get(Genreal Get) all users
app.get('/users',(req, res)=>{
    res.status(200).json(users);
});

app.get('/posts/:year/:month/:day', (req, res) =>{
    const {year, month, day } = req.params;
    // const year = req.params.year;
    // const month = req.params.month;
    // const day = req.params.day;
    res.send(`Post from ${day}/${month}/${year}`);
});


app.get("products/:category/:{/:id}", (req,res)=> {
    const { category, id} = req.params;
    if (id) {
    res.send(`Product ${id} in ${category}`),
} else {
    res.send (`All product in ${category}`),
}
});

//GET a single user by ID
app.get('/users/:name', (req, res)=>{
    const name = (req.params.name);
    const user = users.filter(u=> u.name === name);

    if (!user) {
        return res.status(404). json({error: 'User not found'})
    }
    res.status(200).json(user);
});