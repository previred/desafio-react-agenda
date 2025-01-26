const data = require('../db.json');

class User {
    constructor(id, name, description, photo) {
      this.id = id;
      this.name = name;
      this.description = description;
      this.photo = photo;
    }
  }

 // In-memory database
 const users = data

 module.exports ={
    User,
    users
}