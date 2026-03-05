import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { BaseUrl } from "../env/env.enviroment";

export const tokenContext = createContext();

export default function TokenContextProvider({ children }) {
  
  let [userData, setUserData] = useState(null);
  let [userToken, setUserToken] = useState(function () {
    return localStorage.getItem("token") || null;
  });

  useEffect(() => {
    if (localStorage.getItem("token") !== null) {
      axios
        .get(`${BaseUrl}users/profile-data`, {
          headers: {
          'Authorization': `Bearer ${userToken}`,
        },
        })
        .then((response) => {
          setUserData(response.data.data.user);
        });
    }
  }, []);

  return (
    <tokenContext.Provider value={{ userToken, setUserToken, userData, setUserData }}>
      {children}
    </tokenContext.Provider>
  );
}
