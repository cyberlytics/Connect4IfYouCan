import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import User from '../server/models/user.js';

//import db from '../server/db/connection.js';


let mongo = null;
jest.setTimeout(30000);

beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = await mongo.getUri(); 

    await mongoose.connect(uri);

    //mongoose.set('bufferCommands', true);
}, 30000);

afterEach(async () => {
    
        if (mongo) {
          const collections = await mongoose.connection.db.collections();
          for (let collection of collections) {
            await collection.remove();
          }
        }
  });

afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
});

describe('User Model Test', () => {

    it("create & save user successfully", async () => {
        const userData = { alias: "KingKong", ip: "27.11.1999", color: "Black" };
        const validUser =await User(userData);
        const savedUser = await validUser.save();

        // Object Id should be defined when successfully saved to MongoDB.
        expect(savedUser._id).toBeDefined();
        expect(savedUser.alias).toBe(userData.alias);
        expect(savedUser.ip).toBe(userData.ip);
        expect(savedUser.color).toBe(userData.color);
    },50000);

    it('insert user successfully, but the field not defined in schema should be undefined', async () => {
        const userData = { alias: "KungFuPanda", ip: "21.12.2000", color: "White", nickname: "Pupsi" };
        const userWithInvalidField = new User(userData);
        const savedUserWithInvalidField = await userWithInvalidField.save();
        
        expect(savedUserWithInvalidField._id).toBeDefined();
        expect(savedUserWithInvalidField.nickname).toBeUndefined();
    }, 50000); // TIMEOUT MS

    it('create user without required field should fail', async () => {
        const userData = { alias: 'YoMama' }; // missing required fields

        let err;
        try {
            const invalidUser = new User(userData);
            await invalidUser.save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.region).toBeDefined();
        expect(err.errors.ip).toBeDefined();
    });
});

/*describe('Database Operations', () => {
    it('should create and retrieve a user', async () => {
        const User = mongoose.model('User', new mongoose.Schema({ name: String }));
        const user = new User({ name: 'John Doe' });
        await user.save();

        const foundUser = await User.findOne({ name: 'John Doe' });

        expect(foundUser.name).toBe('John Doe');
    });

    // Add more tests here
});*/
