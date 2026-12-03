import axios from "axios";

const apiBaseUrl =
  process.env.REACT_APP_SERVER_DOMAIN || "http://localhost:5000/api";

const fetchData = async (url) => {
  const { data } = await axios.get(url, {
    baseURL: apiBaseUrl,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return data;
};

export default fetchData;
