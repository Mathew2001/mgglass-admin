import requests from "../httpService";

const pergolaServices = {
  createPergola(body){
    return requests.post("/pergola/add", body);
  },
  updatePergola(id, body){
    return requests.put(`/pergola/update/${id}`, body);
  },
  getPergolaById(id){
    return requests.post(`/pergola/byid/${id}`);
  },
  getAllPergola(){
    return requests.post("/pergola/all");
  },
  deletePergola(id){
    return requests.delete(`/pergola/delete/${id}`);
  },
  getPergolaByCatId(id){
    return requests.post(`/pergola/bycatid/${id}`);
  }
}

export default pergolaServices;