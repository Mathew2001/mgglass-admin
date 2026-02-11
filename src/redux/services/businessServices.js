import requests from "./httpService";

const businessServices = {
  createBusiness(body){
    return requests.post("/business/add", body);
  },
  updateBusiness(id, body){
    return requests.put(`/business/update/${id}`, body);
  },
  getBusiness(){
    return requests.get("/business/get");
  },
}


export default businessServices;