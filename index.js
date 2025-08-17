const express = require("express")
const mongoose = require("mongoose")
const {addUser, getUser} = require("./controllers/user.controller")
const app = express();
app.use(express.json());

app.use("/api/add-user", addUser)
app.use("/api/get-user", getUser)

const connectDB = async ()=>{
    await mongoose.connect("Your MongoDB URL").then(()=>{
            console.log("mongoDB connected");
        })
}


app.listen(5000, () => {
    connectDB();
    console.log("The server started on 5000 port");
});
