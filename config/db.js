import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
connectDB.connect((err) => {
  if (err) {
    console.log("Error connecting to the database:", err);
    return;
  } else {
    console.log("Connected to the database");
  }
});

export default connectDB;