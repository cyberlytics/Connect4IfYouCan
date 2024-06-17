import express from "express";

// Verbindung zur Mongo_Datenbank
import db from "../db/connection.js";

// Hilft mit der Handhabung von der automatisch generierten ID von MongoDB
import { ObjectId } from "mongodb";

// Importieren von Schemas, damit wichtiger Inhalt angegeben werden muss, bevor Field in DB gespeichert wird
import User from '../models/user.js'; 
import Lobby from '../models/lobbies.js';
import Setting from '../models/game_settings.js';
import PowerUp from '../models/powerUps.js';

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
            res.status(500).send({error: "Error: Could not fetch the Users."})
        })
});

//get 1 User by id ( USE CASE: Man will den Namen wissen hinter der ID, die in der Lobby gespeichert ist )
router.get("/users/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

    db.collection("Users")
        .findOne({_id: new ObjectId(req.params.id)})
        .then(doc =>{
            res.status(200).send(doc)
        })
        .catch(err =>{
            res.status(500).send("Error: Could not fetch the user")
        })
    } else{
        res.status(500).send("Error: Not a valid User id")
    }
});

// CREATE new User ( USE CASE: Neuer Spieler besucht unsere Website und gibt Alias ein )
router.post("/users", async(req, res) =>{

    try { 
        let new_user = new User ({
            alias: req.body.alias,
            ip: req.body.ip,
            color: req.body.color,
        });

    db.collection("Users")
        .insertOne(new_user)
        .then(result => {
            res.status(201).send(result)
        })
        .catch(err =>{
            res.status(500).send("Error: Could not create a new User")
        })} 
        catch (err) {
            console.error(err);
            res.status(500).send("Error: Not adding User");
        }
});

// PATCH existing User by ID ( USE CASE: User gibt neuen Alias ein oder entscheidet sich für neue Farbe )
router.patch("/users/:id", async(req,res)=> {

    const updates={}
    const query = { _id: new ObjectId(req.params.id) }

    if (req.body.alias) {
        updates.$set = { alias: req.body.alias };
    }

    if (req.body.color) {
        updates.$set = { color: req.body.color };
    }

    try {

    if(ObjectId.isValid(req.params.id)){

        db.collection("Users")
            .updateOne(query, updates)
            .then(result =>{
                res.status(200).send(result)
            })
            .catch(err =>{
                res.status(500).send("Error: Could not update the User")
            })
        } else{
            res.status(500).send("Error: Not a valid User id")
        }}
        catch (err) {
            console.error(err);
            res.status(500).send("Error: Not updating User");
        }
});

// DELETE existing User ( USE CASE: Token verloren )
router.delete("/users/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

        db.collection("Users")
            .deleteOne({_id: new ObjectId(req.params.id)})
            .then(result =>{
                res.status(200).send(result)
            })
            .catch(err =>{
                res.status(500).send("Error: Could not delete the User")
            })
        } else{
            res.status(500).send("Error: Not a valid User id")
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
            res.status(500).send("Error: Could not fetch the lobbies.")
        })
});

//get 1 LOBBY by lobbyid
router.get("/lobbies/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

    db.collection("Lobbies")
        .findOne({_id: new ObjectId(req.params.id)})
        .then(doc =>{
            res.status(200).send(doc)
        })
        .catch(err =>{
            res.status(500).send("Error: Could not fetch the lobby")
        })
    } else{
        res.status(500).send("Error: Not a valid lobby id")
    }
});

// CREATE new lobby zu bestehenden Lobbies ( USE CASE: Spieler erstellt neue Lobby )
router.post("/lobbies", async(req, res) =>{

    try { //Nicht lobby=req.body, weil sonst falsche AttributNamen eingegeben und gespeichert werden können.
        let new_lobby = new Lobby ({
            code: req.body.code,
            users: req.body.users,
            settings: req.body.settings,
        });

    db.collection("Lobbies")
        .insertOne(new_lobby)
        .then(result => {
            res.status(201).send(result)
        })
        .catch(err =>{
            res.status(500).send("Error: Could not create a new Lobby")
        })} 
        catch (err) {
            console.error(err);
            res.status(500).send("Error: Not adding new Lobby");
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
                res.status(500).send("Error: Could not delete the lobby")
            })
        } else{
            res.status(500).send("Error: Not a valid lobby id")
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
                res.status(500).send("Error: Could not update the lobby")
            })
        } else{
            res.status(500).send("Error: Not a valid lobby id")
        }}
        catch (err) {
            console.error(err);
            res.status(500).send("Error: Not updating lobby");
        }
        
});


////////////////////////////////////////////////// Settings //////////////////////////////////////////////////

//get ALL Settings ( USE CASE: ANZEIGEN DER AUSWAHLLISTE VON SPIELEINSTELLUNGS-SCHABLONEN )
router.get("/settings", async(req, res) =>{

    let settings=[]

    db.collection("Settings")
        .find()
        .forEach(setting => settings.push(setting))
        .then(() =>{
            res.status(200).send(settings)
        })
        .catch(() => { 
            res.status(500).send("Error: Could not fetch the settings.")
        })
});

// get 1 specific Setting by ID ( USE CASE: LOAD GAME WITH SPECIFIC SETTINGS )
router.get("/settings/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

    db.collection("Settings")
        .findOne({_id: new ObjectId(req.params.id)})
        .then(doc =>{
            res.status(200).send(doc)
        })
        .catch(err =>{
            res.status(500).send("Error: Could not fetch the Settings")
        })
    } else{
        res.status(500).send("Error: Not a valid Setting id")
    }
});

// POST & DELTE & PATCH NOT NEEDED FOR SETTINGS.
// -> Ein User kann nicht einfach eine neue Schablone für jeden Spieler erstellen oder löschen oder ändern.
// Nur der Admin über die DB, kann das vollziehen
// Benutzerdefinierte Spieleinstellungen für ein Game werden beim Server/Client gespeichert



////////////////////////////////////////////////// PowerUps //////////////////////////////////////////////////

//get ALL PowerUps ( USE CASE: ANZEIGEN DER AUSWAHLLISTE VON POWERUPS, BEI DER ERSTELLUNG VON DEN GAME SETTINGS )
router.get("/powerups", async(req, res) =>{

    let powerups=[]

    db.collection("Power_Ups")
        .find()
        .forEach(powerup => powerups.push(powerup))
        .then(() =>{
            res.status(200).send(powerups)
        })
        .catch(() => { 
            res.status(500).send("Error: Could not fetch the Power_Ups.")
        })
});

// get 1 specific PowerUp by ID ( USE CASE: LOAD available PowerUp for SPECIFIC Game_Settings )
router.get("/powerups/:id", async(req, res) =>{

    if(ObjectId.isValid(req.params.id)){

    db.collection("Power_Ups")
        .findOne({_id: new ObjectId(req.params.id)})
        .then(doc =>{
            res.status(200).send(doc)
        })
        .catch(err =>{
            res.status(500).send("Error: Could not fetch the PowerUp")
        })
    } else{
        res.status(500).send("Error: Not a valid PowerUp ID")
    }
});

// POST & DELTE & PATCH NOT NEEDED FOR POWER_UPS. -> Siehe Oben, ähnlich bei Settings

export default router;