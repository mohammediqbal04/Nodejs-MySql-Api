import userModel from "../models/userModel.js";

const getAllUsers = async (req, res) => {
  try {
    userModel.getAllUsers((err, results) => {
      if (err) {
        res.status(500).json({ error: "Database error" });
      } else {
        res.json(results);
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

const AddUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Name and email are required" });
    }
    userModel.createUser({ name, email }, (err, results) => {
      if (err) {
        res.status(500).json({ error: "Database error" });
      } else {
        res.status(201).json({ message: "User created successfully", user: results });
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

export { getAllUsers, AddUser };