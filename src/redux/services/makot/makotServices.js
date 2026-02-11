import requests from "../httpService";

const makotServices = {
  createMakot(body){
    return requests.post("/makot/add", body);
  },
  updateMakot(id, body){
    return requests.put(`/makot/update/${id}`, body);
  },
  getMakotById(id){
    return requests.post(`/makot/byid/${id}`);
  },
  getAllMakot(){
    return requests.post("/makot/all");
  },
  deleteMakot(id){
    return requests.delete(`/makot/delete/${id}`);
  },
  getMakotByCatId(id){
    return requests.post(`/makot/bycatid/${id}`);
  }
}

export default makotServices;