import axios from "axios";

export const api = axios.create({
  baseURL: "https://mock-api.example.com", // change to your backend later
});
