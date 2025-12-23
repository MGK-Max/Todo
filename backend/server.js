import express from "express";
import cors from "cors";
import mongoose from "mongoose";



const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/Todo")
.then(() => console.log("MongoDB connected successfully"))
.catch((err) => console.error("MongoDB connection error:", err));

const userSchema = new mongoose.Schema({
        title:{
            type:String,
            required:true
        },
        description:String,
        completed:{
            type:Boolean,
            default:false
        }

  });

const User = mongoose.model("todo", userSchema);

app.post("/todos", async (req, res) => {

  if (!req.body){
    res.status(400).send("Give the Proper Data");
    return;
  }
  const data = new User(req.body);
  await data.save();
  res.status(201).send(data);
});

app.put("/todos/:id", async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, req.body,{new:true})      
    res.send('Todo updated successfully')
  });

app.delete("/todos/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send("Todo deleted successfully");
});




app.get("/todos", async (req, res) => {
  const data = await User.find();
  res.json(data);
});



app.get("/", (req, res) => {
  res.send("Server is running and MongoDB is connected!");
});

app.listen(3333, () => {
  console.log("Server started on http://localhost:3333");
});