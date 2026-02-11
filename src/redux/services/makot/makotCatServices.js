import requests from "../httpService";

const makotCatServices = {
  createMakotCat(body){
    return requests.post("/makotCat/add", body);
  },
  getAllMakotCat(){
    return requests.post("/makotCat/all");
  },
  updateMakotCat(id, body){
    return requests.put(`/makotCat/update/${id}`, body);
  },
  getMakotCatById(id){
    return requests.post(`/makotCat/byid/${id}`);
  },
  deleteMakotCat(id){
    return requests.delete(`/makotCat/delete/${id}`);
  }
}

export default makotCatServices;