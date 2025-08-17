import axios from "axios";
import { URL } from "./config";

export const login = async (email, password) => {
  try {
    console.log("URL: " + URL);

    const user = await axios.post(URL + "/user/login", {
      email,
      password,
    });

    // if (user.data.status === "error") return user.data;

    return user.data;
  } catch (error) {
    console.error("Error: ", error);
  }
};

export const register = async (firstName, lastName, email, password) => {
  try {
    const response = await axios.post(URL + "/user/register", {
      firstName,
      lastName,
      email,
      password,
    });

    return response.data;
  } catch (error) {
    console.log(`Error: ${error}`);
  }
};
