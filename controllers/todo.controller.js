import Todo from "../models/todoModel.js";
import redisClient from "../config/redis.js";

export const getTodos = async (req, res) => {

const cache = await redisClient.get("todos");

if (cache) {
console.log("Data from Redis");
return res.json(JSON.parse(cache));
}

const todos = await Todo.find();

await redisClient.set("todos", JSON.stringify(todos), {
EX: 60
});

console.log("Data from MongoDB");

res.json(todos);
};

export const createTodo = async (req, res) => {

const todo = new Todo({
title: req.body.title
});

const saved = await todo.save();

await redisClient.del("todos");

res.status(201).json(saved);
};

export const deleteTodo = async (req, res) => {

await Todo.findByIdAndDelete(req.params.id);

await redisClient.del("todos");

res.json({ message: "Todo deleted" });
};