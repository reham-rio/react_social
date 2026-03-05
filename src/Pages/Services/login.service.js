import axios from "axios";
import { BaseUrl } from "../../env/env.enviroment";

export async function loginData(dataForm) {
    let {data} = await axios.post(`${BaseUrl}users/signin`, dataForm)
    return data;
    
}