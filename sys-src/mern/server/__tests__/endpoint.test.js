import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../server.js'; // Import app from server.js
import User from '../models/user.js';
import Lobby from '../models/lobbies.js';
import Setting from '../models/game_settings.js';
import PowerUp from '../models/powerUps.js';
import { ObjectId } from 'mongodb';

let mongoServer;

const newUser = {
  alias: 'NewTestUser',
  ip: '192.168.1.1',
  color: 'Türkis'
};
let userId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();

  // Disconnect the real DB from connection.js
  await mongoose.disconnect();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

///////////////////////////////////////////////////// USERS /////////////////////////////////////////////////////
describe('User Endpoint Tests', () => {

  // Test for GET /users endpoint
  it('GET /users should return list of users', async () => {
    const response = await request(app).get('/record/users');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.any(Array));
  });

  // Test for POST /users endpoint
  it('POST /users should create a new user', async () => {
    const response = await request(app)
      .post('/record/users')
      .send(newUser);

    expect(response.status).toBe(201);
    expect(response.body.new_user.alias).toBe(newUser.alias);
    userId = response.body.new_user._id;
  });

  // Test for GET /users/:id endpoint
  it('GET /users/:id should return a user by ID', async () => {
    const response = await request(app).get(`/record/users/${userId}`);
    expect(response.status).toBe(200);
    expect(response.body._id).toEqual(userId);
  });

  // Test for PATCH /users/:id endpoint
  it('PATCH /users/:id should update a user by ID', async () => {
    const updatedData = { alias: 'UpdatedAlias', color: 'Blau' };
    const response = await request(app)
      .patch(`/record/users/${userId}`)
      .send(updatedData);

    expect(response.status).toBe(200);
    expect(response.body.acknowledged).toBe(true);
  });

  // Test for DELETE /users/:id endpoint
  it('DELETE /users/:id should delete a user by ID', async () => {
    const response = await request(app).delete(`/record/users/${userId}`);
    expect(response.status).toBe(200);
    const deletedUser = await User.findById(userId);
    expect(deletedUser).toBeNull();
  });
});

///////////////////////////////////////////////////// LOBBIES /////////////////////////////////////////////////////
describe('Lobbies Endpoint Tests', () => {
  let lobbyId;

  const newLobby = {
    code: 9999,
    users: [newUser],
    settings: new ObjectId("666bed91e973654895acaa18")
  };

  // Test for GET /lobbies endpoint
  it('GET /lobbies should return list of lobbies', async () => {
    const response = await request(app).get('/record/lobbies');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.any(Array));
  });

  // Test for POST /lobbies endpoint
  it('POST /lobbies should create a new lobby', async () => {
    const response = await request(app)
      .post('/record/lobbies')
      .send(newLobby);

    expect(response.status).toBe(201);
    lobbyId = response.body.new_lobby._id;
  });

  // Test for GET /lobbies/:id endpoint
  it('GET /lobbies/:id should return a lobby by ID', async () => {
    const response = await request(app).get(`/record/lobbies/${lobbyId}`);
    expect(response.status).toBe(200);
    expect(response.body._id).toEqual(lobbyId);
  });

  // Test for PATCH /lobbies/:id endpoint
  it('PATCH /lobbies/:id should update a lobby by ID', async () => {
    const updatedData = { code: 'XYZ789' };
    const response = await request(app)
      .patch(`/record/lobbies/${lobbyId}`)
      .send(updatedData);

    expect(response.status).toBe(200);
    expect(response.body.acknowledged).toBe(true);
  });

  // Test for DELETE /lobbies/:id endpoint
  it('DELETE /lobbies/:id should delete a lobby by ID', async () => {
    const response = await request(app).delete(`/record/lobbies/${lobbyId}`);
    expect(response.status).toBe(200);
    const deletedLobby = await Lobby.findById(lobbyId);
    expect(deletedLobby).toBeNull();
  });
});

///////////////////////////////////////////////////// SETTINGS /////////////////////////////////////////////////////
describe('Settings Endpoint Tests', () => {
  // Test for GET /settings endpoint
  it('GET /settings should return list of settings', async () => {
    const response = await request(app).get('/record/settings');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.any(Array));
  });

  // Test for GET /settings/:id endpoint
  it('GET /settings/:id should return game settings by ID', async () => {
    const settingId = "666bed91e973654895acaa18";
    const response = await request(app).get(`/record/settings/${settingId}`);
    expect(response.status).toBe(200);
    expect(response.body._id).toEqual(settingId);
  });
});

///////////////////////////////////////////////////// POWERUPS /////////////////////////////////////////////////////
describe('PowerUps Endpoint Tests', () => {
  // Test for GET /powerups endpoint
  it('GET /powerups should return list of powerups', async () => {
    const response = await request(app).get('/record/powerups');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expect.any(Array));
  });

  // Test for GET /powerups/:id endpoint
  it('GET /powerups/:id should return a powerup by ID', async () => {
    const powerupId = "666bee13e973654895acaa1c"; // This is the only PowerUp we have for now
    const response = await request(app).get(`/record/powerups/${powerupId}`);
    expect(response.status).toBe(200);
    expect(response.body._id).toEqual(powerupId);
  });
});
