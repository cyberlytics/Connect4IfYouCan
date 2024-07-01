import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import User from '../models/user.js';
import Lobby from '../models/lobbies';
import PowerUp from '../models/powerUps.js';
import Setting from '../models/game_settings.js';
//import db from '../server/db/connection.js';

let mongo = null;

beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = await mongo.getUri(); 

    await mongoose.connect(uri);

});

afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
});

describe('User Model Test', () => {

    it("create & save user successfully", async () => {
        const userData = { alias: "KingKong", ip: "27.11.1999", color: "Black" };
        const validUser =new User(userData);
        const savedUser = await validUser.save();

        // Object Id should be defined when successfully saved to MongoDB.
        expect(savedUser._id).toBeDefined();
        expect(savedUser.alias).toBe(userData.alias);
        expect(savedUser.ip).toBe(userData.ip);
        expect(savedUser.color).toBe(userData.color);
    });

    it('insert user successfully, but the field not defined in schema should be undefined', async () => {
        const userData = { alias: "KungFuPanda", ip: "21.12.2000", color: "White", nickname: "Pupsi" };
        const userWithInvalidField = new User(userData);
        const savedUserWithInvalidField = await userWithInvalidField.save();
        
        expect(savedUserWithInvalidField._id).toBeDefined();
        expect(savedUserWithInvalidField.nickname).toBeUndefined();
    }); // Für Timeout zwischen die Klammern

    it('create user without required field should fail', async () => {
        const userData = { alias: 'YoMama' }; 

        let err;
        try {
            const invalidUser = new User(userData);
            await invalidUser.save();
        } catch (error) {
            err = error;
        }
        expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
        expect(err.errors.ip).toBeDefined();
    });
});

describe('Lobby Schema Test', () => {
    it('create & save lobby successfully', async () => {
      const lobbyData = { code: 1234, users: ['User1', 'User2'], settings: new mongoose.Types.ObjectId() };
      const validLobby = new Lobby(lobbyData);
      const savedLobby = await validLobby.save();
  
      expect(savedLobby._id).toBeDefined();
      expect(savedLobby.code).toBe(lobbyData.code);
      expect(savedLobby.users).toEqual(lobbyData.users);
      expect(savedLobby.settings).toEqual(lobbyData.settings);
    });
  
    it('create lobby without required field should fail', async () => {
      const lobbyData = { code: 1234 }; // missing required fields
      let err;
      try {
        const invalidLobby = new Lobby(lobbyData);
        await invalidLobby.save();
      } catch (error) {
        err = error;
      }
  
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.errors.users).toBeDefined();
      expect(err.errors.settings).toBeDefined();
    });
  });


  describe('PowerUp Schema Test', () => {
    it('create & save power up successfully', async () => {
      const powerUpData = { name: 'Speed Boost', description: 'Increases speed by 20%' };
      const validPowerUp = new PowerUp(powerUpData);
      const savedPowerUp = await validPowerUp.save();
  
      expect(savedPowerUp._id).toBeDefined();
      expect(savedPowerUp.name).toBe(powerUpData.name);
      expect(savedPowerUp.description).toBe(powerUpData.description);
    });
  
    it('create power up without required field should fail', async () => {
      const powerUpData = { name: 'Speed Boost' }; // missing required field
      let err;
      try {
        const invalidPowerUp = new PowerUp(powerUpData);
        await invalidPowerUp.save();
      } catch (error) {
        err = error;
      }
  
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.errors.description).toBeDefined();
    });
  });
  


  describe('Setting Schema Test', () => {


    it('create & save setting successfully', async () => {
      const settingData = {
        name: 'Default Game',
        board_color: 'Green',
        num_chips: 50,
        duration: 300,
        num_rounds: 10,
        power_ups: ['PowerUp1', 'PowerUp2'],
      };
      const validSetting = new Setting(settingData);
      const savedSetting = await validSetting.save();
  
      expect(savedSetting._id).toBeDefined();
      expect(savedSetting.name).toBe(settingData.name);
      expect(savedSetting.board_color).toBe(settingData.board_color);
      expect(savedSetting.num_chips).toBe(settingData.num_chips);
      expect(savedSetting.duration).toBe(settingData.duration);
      expect(savedSetting.num_rounds).toBe(settingData.num_rounds);
      expect(savedSetting.power_ups).toEqual(settingData.power_ups);
    });
  
    it('create setting with invalid num_chips value should fail', async () => {
      const settingData = {
        name: 'Default Game',
        num_chips: 200, // invalid value, should be between 4 and 100
        duration: 300,
        num_rounds: 10,
        power_ups: ['PowerUp1', 'PowerUp2'],
      };
      let err;
      try {
        const invalidSetting = new Setting(settingData);
        await invalidSetting.save();
      } catch (error) {
        err = error;
      }
  
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.errors.num_chips).toBeDefined();
    });
  
    it('create setting without required field should fail', async () => {
      const settingData = { num_chips: 10}; // missing required fields
      let err;
      try {
        const invalidSetting = new Setting(settingData);
        await invalidSetting.save();
      } catch (error) {
        console.error('Error:', error); // Log the error
        err = error;
      }
  
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.errors.name).toBeDefined();
    });
  });