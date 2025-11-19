const express = require('express');
const app = express();
const cors = require("cors");
const mongoose = require("mongoose")
const port = 8080;
const List = require('./User');
const Login = require("./LoginModel")

mongoose
    .connect("mongodb://127.0.0.1:27017/capstone", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log("Connected to the database!");
    })
    .catch((err) => {
        console.log("Cannot connect to the database!", err);
        process.exit();
    });
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("hello")
})


app.post('/list', (req, res) => {
    console.log("our body")
    console.log(req.body)
    const newList = new List({
        dream: req.body.dream,
        isActive: req.body.active
    });
    newList
        .save()
        .then(savedDream => {
            console.log('dream saved', savedDream)
            res.json(savedDream)
        })
        .catch(err => {
            console.error('Post error saving dream', err)
            res.status(500).json({ error: "an error occurred earlier saving  dream" })
        });

});

app.get("/list", (req, res) => {
    List.find({})
        .then(data => {
            res.json(data)
        })
        .catch((err) => {
            console.log("Got error getting dream " + err)
            res.stauts(500).send("Error getting dream")
        });
});


app.put("/list/:id", (req, res) => {
    List.findByIdAndUpdate(
        req.params.id,
        {
            dream: req.body.dream,
            isActive: req.body.isActive,
        },
        { new: true }
    )
        .then((data) => {
            console.log("Dream updated: " + data);
            res.json(data);
        })
        .catch((err) => {
            console.log("Error updating dream " + err)
            res.status(500).send("Error updating dream")
        })
});
app.delete("/list/:id", (req, res) => {
    const vacId = req.params.id
    List.findByIdAndDelete(vacId)
        .then((data) => {
            console.log("dream deleted " + data);
            res.send("record deleted");
        })
        .catch((err) => {
            console.log("Error deleting dream " + err)
            res.stauts(500).send("Error deleting dream")
        });
});

app.get('/login', async (req, res) => {
    try {
        const people = await Users.find({})
        req.json(people)
    } catch (err) {
        console.error(err)
        res.status(500).send(`Error app listening on port ${port}`)
    }
})
app.post('/login', (req, res) => {
    const { username, password } = req.body
    console.log(req.body)
    const newLogin = new Login({
        username: username,
        password: password


    })
    newLogin.save()
        .then(savedUser => {
            console.log('user saved:', savedUser)
            res.json(savedUser)
        })
        .catch(err => {
            console.error('error saving user:', err)
            res.status(500).json({ error: 'an error occured while saving user' })
        })
})
app.get('/login', async (req, res) => {
    try {
        const logger = await Login.find({})
        req.json(logger)
    } catch (err) {
        console.error(err)
        res.status(500).send(`Error app listening on port ${port}`)
    }
})



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});