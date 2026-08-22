import axios from "axios";

async function CallAxios(type = "GET", apipath, sendata = null, token = null) {
  let nodepath = "http://localhost:6161/api/";

  try {
    let callapi = await axios({
      url: nodepath + apipath,
      method: type,
      data: sendata,
      headers: {
        authorization: token,
      },
    });

    return callapi.data;
  } catch (error) {
    console.error("API Error:", error);
  }
}

export default CallAxios;
