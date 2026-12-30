import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GenericData {
  showLoader = signal(false);
  openLoader = () => {
    this.showLoader.set(true);
  }
  hideLoader = () => {
    this.showLoader.set(false);
  }

  

  getSessionAdminData = () => {
    return sessionStorage.getItem('adminData');
  }
  getSessionToken = () => {
    return sessionStorage.getItem('token');
  }

    setSessionToken = (token:string) => {
    sessionStorage.setItem('token',token);
  }

    setSessionAdminData = (data:any) => {
    sessionStorage.setItem('adminData',JSON.stringify(data));
  }

    setUserPhoto = (photo:string) => {
    sessionStorage.setItem('userPhoto',JSON.stringify(photo));
  } 
  getUserPhoto = () => {
    return sessionStorage.getItem('userPhoto');
  } 

}
