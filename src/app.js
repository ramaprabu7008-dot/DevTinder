const express = require("express");
const bcrypt = require("bcrypt");
const { validateSignUpData } = require("./utils/validation");
const Ram = require("./modules/user");
const { connectDb } = require("./Config/database");
const app = express();
app.use(express.json());
app.post("/usersignup", async (req, res) => {


    const user = new Ram(req.body);
    try {
        validateSignUpData(req);
        const { name, email, password, age, gender, location, interests } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const user = new Ram({
            name,
            email,
            password: passwordHash,
            age,
            gender,
            location,
            interests,
        });

        await user.save();
        res.send("user added ");
    } catch (err) {
        res.status(400).send("error saving the user:" + err.message);
    }
});
app.post("/userlogin", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Ram.findOne({ email });
        if (!user) {
            throw new Error("Wrong email or password");
        }
        const isPassWordValid = await bcrypt.compare(password,user.password);
        if(isPassWordValid){
            res.send("Login successful");
        }
        else{
            throw new Error("Wrong email or password");
        }
    }
    catch (err) {
        res.status(500).send("Error fetching user: " + err.message);
    }
});

app.get("/users", async (req, res) => {
    const userMail = req.body.email;
    try {
        const user = await Ram.findOne({ email: userMail });
        if (user.length === 0) {
            res.send(user);
        } else {
            res.status(404).send("User not found");
        }
    } catch (err) {
        res.status(500).send("Error fetching user: " + err.message);
    }
});
app.get("/all", async (req, res) => {
    try {
        const users = await Ram.find();
        res.send(users);
    } catch (err) {
        res.status(500).send("Error fetching users: " + err.message);
    }
});
app.delete("/delete", async (req, res) => {
    const userId = req.body.id;
    try {
        const result = await Ram.findByIdAndDelete(userId);
        res.send("User deleted successfully");
    } catch (err) {
        res.status(500).send("Error deleting user: " + err.message);
    }
});
app.patch("/update", async (req, res) => {
    const userId = req.body.id;
    const updateData = req.body;

    try {
        const allowed_updates = [
            "id",
            "name",
            "age",
            "gender",
            "location",
            "interests",
        ];
        const isUpdateAllowed = Object.keys(updateData).every((key) => allowed_updates.includes(key));
        if (!isUpdateAllowed) {
            return res.status(400).send("Invalid updates");
        }
        const user = await Ram.findByIdAndUpdate(userId, updateData, {
            new: true,
            runValidators: true,
        });
        if (!user) {
            return res.status(404).send("User not found");
        }
        res.send("User updated successfully");

    } catch (err) {
        res.status(500).send("Error updating user: " + err.message);
    }
});
connectDb()
    .then(() => {
        console.log("Database connected");
        app.listen(7777, () => {
            console.log("server is running on port 7777");
        });
    })
    .catch((err) => {
        console.log("Database connection failed", err);
    });




