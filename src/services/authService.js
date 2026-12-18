import api from "./api";

const authService = {
  login: async (credentials) => {
    const response = await api.post("/login", credentials);

    return response.data;
  },

  logout: async () => {
    const response = await api.post("/logout");

    return response.data;
  },
};

export default authService;
