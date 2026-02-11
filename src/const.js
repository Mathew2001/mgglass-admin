import Resizer from "react-image-file-resizer";

export const UPLOAD_IMG_HEIGHT = 300;
export const MAX_UPLOAD_IMG_SIZE = 5000000;
export const MAX_IMAGE_FILES = 5;

export const dataURLtoFile = (dataurl, filename) => {
  var arr = dataurl.split(","),
    mime = arr[0].match(/:(.*?);/)[1],
    bstr = atob(arr[1]),
    n = bstr.length,
    u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};

export const resizeFile = (file) =>
  new Promise((resolve) => {
    Resizer.imageFileResizer(
      file,
      300,
      300,
      "PNG",
      100,
      0,
      (uri) => {
        resolve(uri);
      },
      "base64",
      300,
      300
    );
  });

const ROUTES = {
  LOGIN: "/login",
  BUSINESS_EDIT: "/business/edit/:id",
  MECKLAHON_ADD: "/mecklahon/add",
  MECKLAHON_EDIT: "/mecklahon/edit/:id",
  MECKLAHON_CAT_ADD: "/mecklahonCat/add",
  MECKLAHON_CAT_EDIT: "/mecklahonCat/edit/:id",
  MECKLAHON_CATS: "/mecklahonCats",
  MECKLAHON_LAYOUT: "/mecklahonLayout",
  PERGOLA_ADD: "/pergola/add",
  PERGOLA_EDIT: "/pergola/edit/:id",
  PERGOLA_CAT_ADD: "/pergolaCat/add",
  PERGOLA_CAT_EDIT: "/pergolaCat/edit/:id",
  PERGOLA_CATS: "/pergolaCats",
  PERGOLA_LAYOUT: "/pergolaLayout",
  MAKOT_ADD: "/makot/add",
  MAKOT_EDIT: "/makot/edit/:id",
  MAKOT_CAT_ADD: "/makotCat/add",
  MAKOT_CAT_EDIT: "/makotCat/edit/:id",
  MAKOT_CATS: "/makotCats",
  MAKOT_LAYOUT: "/makotLayout",
  REVIEW_LAYOUT: "/reviewLayout",
  CONTACT_US_LAYOUT: "/contactUsLayout",
  ADMIN_NEW_PAGE: "/page/add",
  ADMIN_EDIT_PAGE: "/page/edit/:id",
  ADMIN_PAGES: "/pages",
}

export const USER_ROLES = {
  OWNER: "OWNER",
  SUPER_ADMIN: "SUPER_ADMIN",
}

export const REGEX = {
  HEBREW_REGEX: /^[\p{Script=Hebrew}\p{N}\p{P}\p{S}\p{Z}\s]*$/u,
  ENGLISH_REGEX: /^[\p{Script=Latin}\p{N}\p{P}\p{S}\p{Z}\s]*$/u
} 


export default ROUTES;