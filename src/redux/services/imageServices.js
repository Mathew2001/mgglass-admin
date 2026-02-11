import requests from "./httpService";

const imageServices = {
  addImage(formData){
    return requests.post("/image/add/single",formData,{headers: { "Content-Type": "multipart/form-data" },withCredentials: true})
  },
  addMultipleImages(formData){
    return requests.post("/image/add/multiple",formData,{headers: { "Content-Type": "multipart/form-data" },withCredentials: true})
  },
  deleteImage(public_id){
    return requests.delete(`/image/delete`,{ data: { public_id } });
  }
}

export default imageServices;