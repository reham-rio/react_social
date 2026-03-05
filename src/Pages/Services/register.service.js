import axios from "axios";
import { BaseUrl } from "../../env/env.enviroment";

export async function sendRegisterData(dataForm) {
    let {data} = await axios.post(`${BaseUrl}users/signup`, dataForm)
    return data;
    
}