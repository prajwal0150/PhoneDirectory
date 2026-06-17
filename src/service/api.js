import axios from "axios";

const API = axios.create({
  baseURL:
    "https://6a3122c57bc5e1c612653db5.mockapi.io/api/v1",
});

export default API;