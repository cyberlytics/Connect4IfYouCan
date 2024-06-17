import express from "express";

// This will help us connect to the database
import db from "../db/connection.js";

// This help convert the id from string to ObjectId for the _id.
import { ObjectId } from "mongodb";

// Importieren von Schemas, damit wichtiger Inhalt angegeben werden muss, bevor Field in DB gespeichert wird
import User from '../models/user.js'; 
import Lobby from '../models/lobbies.js';

// router wirkt als MiddleWare und übernimmt Kontrolle von Requests
//Request im Localhost -> bsp hier: localhost:5050/record/users 
const router = express.Router();


////////////////////////////////////////////////// USERS //////////////////////////////////////////////////

//get ALL USERS
router.get("/users", async (req, res) =>{

    let users=[]

    db.collection("Users")
        .find()
        .sort({ alias: 1 })
        .forEach(user => users.push(user))
        .then(() =>{
            res.status(200).send(users)
        })
        .catch(() => { 
            res.status(500).send({error: "Could not fetch the users."})
        })
});

//get 1 User by id ( USE CASE: Man will den Namen wissen hinter der ID in der Lobby )
router.get("/users/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

    db.collection("Users")
        .findOne({_id: new ObjectId(req.params.id)})
        .then(doc =>{
            res.status(200).send(doc)
        })
        .catch(err =>{
            res.status(500).send("error: Could not fetch the user")
        })
    } else{
        res.status(500).send("Not a valid user id")
    }
});

////////////////////////////////////////////////// LOBBIES //////////////////////////////////////////////////
//get ALL LOBBIES
router.get("/lobbies", async(req, res) =>{

    let lobbies=[]

    db.collection("Lobbies")
        .find()
        .forEach(lobby => lobbies.push(lobby))
        .then(() =>{
            res.status(200).send(lobbies)
        })
        .catch(() => { 
            res.status(500).send("error: Could not fetch the lobbies.")
        })
});

//get 1 LOBBY
router.get("/lobbies/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

    db.collection("Lobbies")
        .findOne({_id: new ObjectId(req.params.id)})
        .then(doc =>{
            res.status(200).send(doc)
        })
        .catch(err =>{
            res.status(500).send("error: Could not fetch the lobby")
        })
    } else{
        res.status(500).send("Not a valid lobby id")
    }
});


// CREATE new lobby innerhalb lobbies ( USE CASE: Spieler erstellt neue Lobby )
router.post("/lobbies", async(req, res) =>{

    try { //Nicht lobby=req.body, weil sonst falsche AttributNamen eingegeben und gespeichert werden können.
        let lobby = {
            code: req.body.code,
            users: req.body.users,
            settings: req.body.settings,
        };

    db.collection("Lobbies")
        .insertOne(lobby)
        .then(result => {
            res.status(201).send(result)
        })
        .catch(err =>{
            res.status(500).send("Could not create a new Document")
        })} 
        catch (err) {
            console.error(err);
            res.status(500).send("Error adding record");
        }
});

// DELETE existing Lobby ( USE CASE: beide verlassen die Lobby )
router.delete("/lobbies/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

        db.collection("Lobbies")
            .deleteOne({_id: new ObjectId(req.params.id)})
            .then(result =>{
                res.status(200).send(result)
            })
            .catch(err =>{
                res.status(500).send("error: Could not delete the lobby")
            })
        } else{
            res.status(500).send("Not a valid lobby id")
        }

});

// PATCH existing Lobby ( USE CASE: Neue Settings oder Neuer Spieler joined Lobby )
router.patch("/lobbies/:id", async(req,res)=> {

    try {
        const query = { _id: new ObjectId(req.params.id) };
        const updates = {
            $set: {
                code: req.body.code,
                users: req.body.users,
                settings: req.body.settings,
            },
        };

    if(ObjectId.isValid(req.params.id)){

        db.collection("Lobbies")
            .updateOne(query, updates)
            .then(result =>{
                res.status(200).send(result)
            })
            .catch(err =>{
                res.status(500).send("error: Could not update the lobby")
            })
        } else{
            res.status(500).send("Not a valid lobby id")
        }}
        catch (err) {
            console.error(err);
            res.status(500).send("Error updating lobby");
        }
        
});
/*
// This section will help you get a list of all the records.
router.get("/", async (req, res) => {
    let collection = await db.collection("records");
    let results = await collection.find({}).toArray();
    res.send(results).status(200);
});

// This section will help you get a single record by id
router.get("/:id", async (req, res) => {
    let collection = await db.collection("records");
    let query = { _id: new ObjectId(req.params.id) };
    let result = await collection.findOne(query);

    if (!result) res.send("Not found").status(404);
    else res.send(result).status(200);
});

// This section will help you create a new record.
router.post("/", async (req, res) => {
    try {
        let newDocument = {
            name: req.body.name,
            position: req.body.position,
            level: req.body.level,
        };
        let collection = await db.collection("records");
        let result = await collection.insertOne(newDocument);
        res.send(result).status(204);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error adding record");
    }
});

// This section will help you update a record by id.
router.patch("/:id", async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };
        const updates = {
            $set: {
                name: req.body.name,
                position: req.body.position,
                level: req.body.level,
            },
        };

        let collection = await db.collection("records");
        let result = await collection.updateOne(query, updates);
        res.send(result).status(200);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating record");
    }
});

// This section will help you delete a record
router.delete("/:id", async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };

        const collection = db.collection("records");
        let result = await collection.deleteOne(query);

        res.send(result).status(200);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting record");
    }
});
*/
export default router;