import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5002/api/items',
});

export const getItems = async () => API.get('/');
export const addItem = async (item) => API.post('/', item);
export const updateItem = async (id, updatedItem) => API.put(`/${id}`, updatedItem);
export const deleteItem = async (id) => API.delete(`/${id}`);