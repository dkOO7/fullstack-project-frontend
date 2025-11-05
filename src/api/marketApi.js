import axiosClient from "./axiosclient";

const marketApi = {
  getMarketData: () => axiosClient.get("/market"),
};

export default marketApi;
