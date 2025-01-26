const express = require('express')
const app = express()
const dotenv = require('dotenv')
const cors = require('cors')
const userRouter = require('./Router/userRouter')
dotenv.config()
const http = require('http');

// Set up CORS policy options   
const corsOptions = {
    origin: `http://localhost:${process.env.FRONEND_PORT}`, //set port frontend   
    credentials: true, 
    optionsSuccessStatus: 200 // for older browser support
  }


// Set up middlewares for server to accept form data and return json
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors(corsOptions)) // cors policy options

// Route
app.use('/api', userRouter)

// Start server
app.listen(process.env.PORT || 9000, () => {
    console.log(`Server is running on port ${process.env.PORT}...`)
  })