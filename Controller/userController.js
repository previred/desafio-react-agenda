const {User, users } = require('../Model/userModel')

function getAllUser(){
    return users
}

// Read - Get user by Name
function getUserByName(userId) {
    const foundUser = users.users.find(findUser => findUser.id === userId)
    if (foundUser) {
      return foundUser
    } else {
      return false
    }
}

  // Add - Create new User
function createUser(name, description, photo) {   
    const userToAdd = new User(users.length + 1, name, description, photo)
    users.push(userToAdd)
    return userToAdd
  }


// Delete by id
function deleteUserById(userId) {
    console.log('id a eliminar: ', userId)
    
    const foundIndex= users.users.findIndex(user => user.id === userId)   
    if (foundIndex !== -1) {
        users.users.splice(foundIndex, 1)
      return true
    }
    return false
  }

  module.exports = {
    getAllUser,
    getUserByName,
    createUser,
    deleteUserById
  }