import requests from "../httpService";

const mecklahonCatServices = {
  createMeklahonCat(body){
    return requests.post("/mecklahonCat/add", body);
  },
  getAllMeklahonCat(){
    return requests.post("/mecklahonCat/all");
  },
  updateMeklahonCat(id, body){
    return requests.put(`/mecklahonCat/update/${id}`, body);
  },
  getMeklahonCatById(id){
    return requests.post(`/mecklahonCat/byid/${id}`);
  },
  deleteMeklahonCat(id){
    return requests.delete(`/mecklahonCat/delete/${id}`);
  }
}

export default mecklahonCatServices;