const express = require('express')
const router = express.Router()
const userController = require('../Controller/userController')

//Get All Users
router.get('/users', (req, res)=>{
    const users = userController.getAllUser()   
    res.status(200).json(users)
})

//Get Users by Id
router.get('/users/:id', (req, res) =>{
    const { id } = req.params
    const user = userController.getUserByName(parseInt(id))
    if(user){
        res.status(200).json(user)
    }else{
        res.status(404).json({message:'product does not found'})
    }
})

// Add User
router.post('/users/add', (req, res) => {
    console.log('Add new User ' + user.name)
    const {user} = req.body
    const newUser = userController.createUser(user.name, user.description, user.photo)  
    res.status(201).json(newUser)
  })

  // Delete User by id
router.delete('/users/:id', (req, res) => {
    const { id } = req.params
    const result = userController.deleteUserById(parseInt(id))
    if (result) {
        res.status(204).end()
    } else {
        res.status(404).json({ message: 'User not found' })
    }
})

module.exports = router;