import { MongoClient, ServerApiVersion } from "mongodb";
import { connect } from "mongoose";

const uri = process.env.ATLAS_URI || "mongodb+srv://module_wae:mongokongoABC@cluster1.kf449kh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1";
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

async function connecting(){
try {
    // Connect the client to the server
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
        "Pinged your deployment. You successfully connected to MongoDB!"
    );
} catch(err) {
    console.error(err);
}
}

connecting();

let db = client.db("Connect4");

export default db;