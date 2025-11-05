import axiosClient from "./axiosclient";

const userApi = {
  login: (credentials) => axiosClient.post("/user/login", credentials),
  register: (data) => axiosClient.post("/user/register", data),
  getProfile: () => axiosClient.get("/user/profile"),
};

export default userApi;
