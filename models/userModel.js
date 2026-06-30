import db from "../config/db.js";

const getAllUsers = (callback) => {
  db.query("SELECT * FROM users", callback);
};

const createUser = (userData, callback) => {
  db.query("INSERT INTO users(name, email) VALUES (?, ?)", 
    [userData.name, userData.email],
    callback
  );
};

export default { getAllUsers, createUser };