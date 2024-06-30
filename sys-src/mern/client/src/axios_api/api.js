// src/api/userApi.js

import axiosInstance from '/axios';


////////////////////////////////////////////////// USERS //////////////////////////////////////////////////


// Get all users
export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get('/users');
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

// Get user by ID
export const getUserById = async (id) => {
  try {
    const response = await axiosInstance.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    throw error;
  }
};

// Create a new user
export const createUser = async (user) => {
  try {
    const response = await axiosInstance.post('/users', user);
    return response.data;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Update a user
export const updateUser = async (id, updates) => {
  try {
    const response = await axiosInstance.patch(`/users/${id}`, updates);
    return response.data;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

// Delete a user
export const deleteUser = async (id) => {
  try {
    const response = await axiosInstance.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

////////////////////////////////////////////////// LOBBIES //////////////////////////////////////////////////

export const getAllLobbies = async () => {
  try {
    const response = await axiosInstance.get('/lobbies');
    return response.data;
  } catch (error) {
    console.error('Error fetching all lobbies:', error);
    throw error;
  }
};

export const getLobbyById = async (id) => {
  try {
    const response = await axiosInstance.get(`/lobbies/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching lobby with id ${id}:`, error);
    throw error;
  }
};

export const createLobby = async (lobbyData) => {
  try {
    const response = await axiosInstance.post('/lobbies', lobbyData);
    return response.data;
  } catch (error) {
    console.error('Error creating lobby:', error);
    throw error;
  }
};

export const updateLobbyById = async (id, updateData) => {
  try {
    const response = await axiosInstance.patch(`/lobbies/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error(`Error updating lobby with id ${id}:`, error);
    throw error;
  }
};

export const deleteLobbyById = async (id) => {
  try {
    const response = await axiosInstance.delete(`/lobbies/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting lobby with id ${id}:`, error);
    throw error;
  }
};


////////////////////////////////////////////////// GAME_SETTINGS //////////////////////////////////////////////////

export const getAllSettings = async () => {
  try {
    const response = await axiosInstance.get('/settings');
    return response.data;
  } catch (error) {
    console.error('Error fetching all settings:', error);
    throw error;
  }
};

export const getSettingById = async (id) => {
  try {
    const response = await axiosInstance.get(`/settings/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching setting with id ${id}:`, error);
    throw error;
  }
};


////////////////////////////////////////////////// POWER_UPS //////////////////////////////////////////////////

export const getAllPowerUps = async () => {
  try {
    const response = await axiosInstance.get('/powerups');
    return response.data;
  } catch (error) {
    console.error('Error fetching all powerups:', error);
    throw error;
  }
};

export const getPowerUpById = async (id) => {
  try {
    const response = await axiosInstance.get(`/powerups/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching powerup with id ${id}:`, error);
    throw error;
  }
};

