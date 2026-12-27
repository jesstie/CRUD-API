import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUsersById,
  updateUser,
} from "../controllers/userController.js";

const userRoutes = express.Router();

// TODO (implement sum function)
userRoutes.get("/users", getAllUsers);
userRoutes.post("/user", createUser);
userRoutes.get("/user/:id", getUsersById);
userRoutes.put("/user/:id", updateUser);
userRoutes.delete("/user/:id", deleteUser);

// userRoutes.get("/users", (req, res) => {
//   res.send({ message: "get all users" });
// });
// userRoutes.post("/user", (req, res) => {
//   res.send({ message: "create user" });
// });
// userRoutes.get("/user/:id", (req, res) => {
//   res.send({ message: "get user with id" });
// });
// userRoutes.put("/user/:id", (req, res) => {
//   res.send({ message: "update user" });
// });
// userRoutes.delete("/user/:id", (req, res) => {
//   res.send({ message: "delete user" });
// });

export default userRoutes;
