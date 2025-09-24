// server8.js
const express = require("express");
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://jhansirambha:J05%407@collegetalenthub.47hm9a4.mongodb.net/student");

const StudentSchema = new mongoose.Schema({ name: String, age: Number });
const Student = mongoose.model("Student", StudentSchema);

const app = express();
app.use(express.json());

// Create
app.post("/students", async (req, res) => res.json(await Student.create(req.body)));

// Read
app.get("/students", async (req, res) => res.json(await Student.find()));

// Update
app.put("/students/:id", async (req, res) =>
  res.json(await Student.findByIdAndUpdate(req.params.id, req.body, { new: true }))
);

// Delete
app.delete("/students/:id", async (req, res) =>
  res.json(await Student.findByIdAndDelete(req.params.id))
);

app.listen(3000, () => console.log("CRUD API running..."));
