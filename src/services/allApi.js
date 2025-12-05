import { commonApi } from "./commonApi"
import { serverURL } from "./serverURL"




// register - content type - application/json
export const registerAPI = async(reqBody)=>{
    return await commonApi(`POST`,`${serverURL}/register`,reqBody)
}

//login - content type - application/json 
export const loginAPI = async(reqBody)=>{
    return await commonApi(`POST`,`${serverURL}/login`,reqBody)
}


//google login -
export const googleloginAPI = async(reqBody)=>{
    return await commonApi(`POST`,`${serverURL}/google-login`,reqBody)
}
//get home books
export const homeBookApi = async()=>{
    return await commonApi(`GET`,`${serverURL}/all-home-book`)
}



// ------------------------------users-----------------------

//upload a book
export const uploadBookAPI = async(reqBody,reqHeader)=>{
    return await commonApi(`POST`,`${serverURL}/add-book`,reqBody,reqHeader)
}
//get all books
export const allBookApi = async(searchKey,reqHeader)=>{
    return await commonApi(`GET`,`${serverURL}/all-book?search=${searchKey}`,"",reqHeader)
}
//get view books
export const viewBookAPI = async(id)=>{
    return await commonApi(`GET`,`${serverURL}/view-book/${id}`,"");
}
// api to update all users
export const updateUserProfileAPI = async (reqBody, reqHeader) => {
  
  return await commonApi(
    `PUT`,
    `${serverURL}/user-profile-update`,
    reqBody,
    reqHeader
  );
};
// get all user books
export const getAllUserBooksApi = async ( reqHeader) => {
  
  return await commonApi(
    `GET`,
    `${serverURL}/user-books`,
    "",
    reqHeader
  );
};
// get all user books
export const getAllUserBroughtBooksApi = async ( reqHeader) => {
  
  return await commonApi(
    `GET`,
    `${serverURL}/user-brought-books`,
    "",
    reqHeader
  );
};

// delete a user books
export const deleteUserBookApi = async (id) => {
  
  return await commonApi(
    `DELETE`,
    `${serverURL}/delete-user-books/${id}`
    
  );
};
// delete a user books
export const deleteUserApi = async (id) => {
  
  return await commonApi(
    `DELETE`,
    `${serverURL}/purchase-books/${id}`
    
  );
};

// make payment
export const makePaymentApi = async (reqBody,reqHeader) => {
  
  return await commonApi(
    `PUT`,
    `${serverURL}/make-payment`,reqBody,reqHeader
  );
};



//------------admin--------
// api to get all book-admin
export const allBookAdminAPI = async (reqHeader) => {
  return await commonApi(`GET`, `${serverURL}/admin-all-books`, "", reqHeader);
};
// api to approve book
export const approveBookAPI = async (reqBody, reqHeader) => {
  return await commonApi(`PUT`, `${serverURL}/approve-book`, reqBody, reqHeader);
};
// api to get all users
export const getAllUsersApi = async(reqHeader)=>{
    return await commonApi(`GET`,`${serverURL}/all-users`,"",reqHeader)
}

// 

// api to get all users
export const updateProfileApi = async (reqBody, reqHeader) => {
  console.log(reqBody);
  return await commonApi(
    `PUT`,
    `${serverURL}/profile-update`,
    reqBody,
    reqHeader
  );
};