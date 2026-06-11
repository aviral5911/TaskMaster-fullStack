
import API from "./api";

// async means this function may take time so dont break or block other operations 
// await means wait for this funtion to complete before moving to next lineok 

export const loginUser = async (username, password) => {
    try {
        const response = await API.post("/auth/login", {
            username: username,
            password: password,
        });

        return response.data;
    } catch (error) {
        console.error("Login error", error);
        throw error;
    }
};

export const registerUser = async (username, password) => {
    try {
        const response = await API.post("/auth/register", {
            username: username,
            password: password,
        });

        return response.data;
    } catch (error) {
        console.error("Register error", error);
        throw error;
    }
};
