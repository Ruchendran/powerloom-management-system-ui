import { Injectable } from '@angular/core';
import { env } from '../environment.local';
import { GenericData } from './generic-data';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

const apiConstant = {
    createEmployee : env.devUrl + "/auth/employee/register",
    getAllAdmins:env.devUrl +"/admin/get-all-admins",
    updateProfilePhoto:env.devUrl +"/admin/profile-photo",
    getAdminPhoto:env.devUrl +"/admin/get-photo",
    getAllEmpCount:env.devUrl +"/users/get-all-employees",
    getAllWeavers :env.devUrl +"/weaver/get-all-weavers",
    getAllWarpers : env.devUrl +"/warper/get-all-warpers",
    addNewLoom : env.devUrl + "/loom/add-loom",
    loomsCount : env.devUrl + "/loom/get-all-looms-count",
    adminRegister : env.devUrl + "/auth/register",
    adminLogin : env.devUrl + "/auth/login",
    employeeLogin:env.devUrl +"/auth/employee/login",
    addNewOrder:env.devUrl +"/order/add-order",
    getOrderCount:env.devUrl + "/order/get-count"
  }

@Injectable({
  providedIn: 'root',
})
export class GenericApi {
  constructor (
    private http :HttpClient,
    private genericData :GenericData
  ){

  }
  setHeaders = () => {
    const token = this.genericData.getSessionToken();
    const headers =  new HttpHeaders({
      'Content-Type':'application/json',
      'Authorization':`Bearer ${token}`
    })
    return headers;
  }

  setHttpParams = () =>{
    const adminData: any = this.genericData.getSessionAdminData();
   
    return adminData ?JSON.parse(adminData)?.handloomName : null;
  }
  
  saveNewWeaver = (weaverDet:any,empType:string) => {
    const payload = {
      handloomName : weaverDet.handloomName,
      userPhoto : weaverDet.photo,
      userName : weaverDet.username,
      password : weaverDet.password,
      empType :empType,
      phoneNo : Number(weaverDet.phone),
      accountNo: weaverDet.accountNo,
      weaverEntity:{}
    }
    const headers = this.setHeaders();
    return this.http.post(apiConstant.createEmployee,payload,{headers});
  }

  getAllAdmins = () =>{
    const headers = this.setHeaders();
    return this.http.get(apiConstant.getAllAdmins,{headers});
  }

  getAllEmployeesCount = () =>{
    const headers = this.setHeaders();
    const params= new HttpParams().set("handloomName",this.setHttpParams());
    return this.http.get(apiConstant.getAllEmpCount,{headers,params});
  }

  getAllWeavers = () => {
    const headers = this.setHeaders();
    const params= new HttpParams().set("handloomName",this.setHttpParams());
    return this.http.get(apiConstant.getAllWeavers,{headers,params});
  }

  getAllWarpers = () => {
    const headers = this.setHeaders();
    const params= new HttpParams().set("handloomName",this.setHttpParams());
    return this.http.get(apiConstant.getAllWarpers,{headers,params}); 
  }

  addNewLoom = (payload:any) =>{
    const headers = this.setHeaders();
    return this.http.post(apiConstant.addNewLoom,payload,{headers});
  }

  getAllLoomsCount = () =>{
    const headers = this.setHeaders();
    return this.http.get(apiConstant.loomsCount,{headers});
  }

   
  adminRegistration = (formData:any) => {
    const payload = {
      "gstNo":formData.gstNo,
      "handloomName":formData.handloomName,
      "userType":formData.userType,
      "password":formData.password,
      "adminPhoto":null
    }
    return this.http.post(apiConstant.adminRegister,payload)
  }

  adminLogin = (formData:any) => {
    const payload = {
      "handloomName":formData.handloomName,
      "userType":formData.userType,
      "password":formData.password,
    }
    return this.http.post(apiConstant.adminLogin, payload);
  }



 
  employeeLogin = (formData:any) =>{
    const payload = {
      "userName":formData.userName,
      "password":formData.password,
      "handloomName":formData.handloomName,
      "userType":formData.userType
    }
    return this.http.post(apiConstant.employeeLogin, payload);
  }

  addNewOrder = (payload:any) =>{
    const headers = this.setHeaders();
    return this.http.post(apiConstant.addNewOrder,payload,{headers});
  }

  getOrderCount = (handloomName:string) =>{
    const headers = this.setHeaders();
    const params = new HttpParams().set("handloomName", handloomName);
    return this.http.get(apiConstant.getOrderCount, {headers, params});
  }

  updateProfilePhoto = (payload:any) =>{
    const headers = this.setHeaders();
    return this.http.put(apiConstant.updateProfilePhoto,payload,{headers});
  }

  getAdminPhoto = (handloomName:string) =>{
    const headers = this.setHeaders();
    const params = new HttpParams().set("handloomName", handloomName);
    return this.http.get(apiConstant.getAdminPhoto, {headers, params});
  }
}
