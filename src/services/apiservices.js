import axios from "axios";

// The base URL of our Spring Boot backend
const API_URL = "https://fullstack-project-backend-production.up.railway.app/api";

/**
 * Registers a new user.
 * @param {object} userData - { username, email, password }
 * @returns {Promise} The axios promise
 */
export const registerUser = (userData) => {
  return axios.post(`${API_URL}/users/register`, userData);
};

/**
 * Logs in a user.
 * @param {object} credentials - { username, password }
 * @returns {Promise} The axios promise
 */
export const loginUser = (credentials) => {
  return axios.post(`${API_URL}/auth/login`, credentials);
};

/**
 * Logs out a user.
 * @returns {Promise} The axios promise
 */
export const logoutUser = () => {
  return axios.post(`${API_URL}/auth/logout`);
};
