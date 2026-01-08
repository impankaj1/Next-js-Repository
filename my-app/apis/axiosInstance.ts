import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

console.log('BASE_URL', BASE_URL);

const axiosInstance = axios.create({
  baseURL: BASE_URL || 'https://jsonplaceholder.typicode.com',
});

export default axiosInstance;
