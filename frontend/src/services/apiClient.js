import axios from "axios";
import config from "../../appconfig";

const apiClient = axios.create({
  baseURL: config.API_URL,
  withCredentials: true,

});

export default apiClient;
