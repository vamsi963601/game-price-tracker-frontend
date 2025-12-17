import axios from 'axios';

const API_URL = 'http://localhost:8080/api/games';

export const getAllGames = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Error fetching games:", error);
        throw error;
    }
};

export const getGameById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching game with id ${id}:`, error);
        throw error;
    }
};

export const createGame = async (gameData) => {
    try {
        const response = await axios.post(API_URL, gameData);
        return response.data;
    } catch (error) {
        console.error("Error creating game:", error);
        throw error;
    }
};

export const deleteGame = async (id) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error(`Error deleting game with id ${id}:`, error);
        throw error;
    }
};
