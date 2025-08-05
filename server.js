const express = require('express')

// initialising express app
const app = express()

//adding a new middleware. see https://masteringjs.io/tutorials/express/express-json for reference
app.use(express.json())

// Defining the port
const PORT = process.env.PORT || 3000

// Create response
app.get('/', (req, res) => {
    res.send('Hello world')
})

// start server and listen to specified port
app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`)
})

app.get('/api/user/:id', (req, res) => {
    const userId = req.params.id;
    res.json({
        userId: userId,
    message: `User with ID ${userId} found.`})
})

app.get('/api/greeting', (req, res) => {
  res.json({ message: 'Hello from your API!' });
});