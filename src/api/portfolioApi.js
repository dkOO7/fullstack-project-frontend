import axiosClient from "./axiosclient";

const portfolioApi = {
  getPortfolio: () => axiosClient.get("/portfolio"),
  getHoldings: () => axiosClient.get("/portfolio/holdings"),
};

export default portfolioApi;
