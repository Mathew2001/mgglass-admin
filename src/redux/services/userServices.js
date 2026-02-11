import requests from "./httpService";

const userServices = {
  login(body){
    return requests.post("/user/login", body);
  },
  verifyOTP(body){
    return requests.post("/user/verify-otp", body);
  },
  requestPasswordReset(body){
    return requests.post("/user/forgot-password", body);
  },
  verifyResetOTP(body){
    return requests.post("/user/verify-reset-otp", body);
  },
  resetPassword(body){
    return requests.post("/user/reset-password", body);
  },
  logout(){
    return requests.post("/user/logout");
  },
  refreshToken(){
    return requests.get("/user/refresh");
  },
  getUserByRole(role){
    return requests.post("/user/me", role);
  },
}
export default userServices;