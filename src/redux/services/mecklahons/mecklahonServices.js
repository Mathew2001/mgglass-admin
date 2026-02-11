import requests from "../httpService";

const mecklahonServices = {
  createMeklahon(body){
    return requests.post("/mecklahon/add", body);
  },
  updateMeklahon(id, body){
    return requests.put(`/mecklahon/update/${id}`, body);
  },
  getMeklahonById(id){
    return requests.post(`/mecklahon/byid/${id}`);
  },
  getAllMeklahon(){
    return requests.post("/mecklahon/all");
  },
  deleteMeklahon(id){
    return requests.delete(`/mecklahon/delete/${id}`);
  },
  getMeklahonByCatId(id){
    return requests.post(`/mecklahon/bycatid/${id}`);
  }
}

export default mecklahonServices;