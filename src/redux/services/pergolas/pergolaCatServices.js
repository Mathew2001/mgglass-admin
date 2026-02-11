import requests from "../httpService";

const pergolaCatServices = {
  createPergolaCat(body){
    return requests.post("/pergolaCat/add", body);
  },
  getAllPergolaCat(){
    return requests.post("/pergolaCat/all");
  },
  updatePergolaCat(id, body){
    return requests.put(`/pergolaCat/update/${id}`, body);
  },
  getPergolaCatById(id){
    return requests.post(`/pergolaCat/byid/${id}`);
  },
  deletePergolaCat(id){
    return requests.delete(`/pergolaCat/delete/${id}`);
  }
}

export default pergolaCatServices;