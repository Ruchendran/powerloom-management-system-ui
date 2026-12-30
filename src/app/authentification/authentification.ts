
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { GenericApi } from '../services/generic-api';
import { GenericData } from '../services/generic-data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-authentification',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './authentification.html',
  styleUrl: './authentification.scss'
})

export class Authentification implements OnInit {

  isLogin = true;

  loginForm: FormGroup;
  registerForm: FormGroup;
  handloomList: string[] = [];

  constructor(
    private fb: FormBuilder,
    private genericApi :GenericApi,
    private genericData :GenericData,
    private router :Router,
    private cdr : ChangeDetectorRef
  ) {

    // LOGIN FORM

    this.loginForm = this.fb.group({

      userType: ['admin', Validators.required],

      handloomName: [''],

      password: ['', Validators.required],

      userName: [''],

      phoneNo: ['']

    });

    // REGISTRATION FORM

    this.registerForm = this.fb.group({

      userType: ['admin', Validators.required],

      handloomName: [''],

      password: ['', [
        Validators.required,
      ]],

      gstNo: [''],

      userName: [''],

      phoneNo: ['']

    });

    this.onLoginRoleChange();
    this.onRegisterRoleChange();

  }

  ngOnInit(): void {  
    this.genericData.openLoader();
    this.genericApi.getAllAdmins().subscribe((res:any)=>{
      this.genericData.hideLoader();
        this.handloomList = res
    },er=>{
      console.error(er);
      // this.genericData.hideLoader();
    });
    this.genericData.hideLoader();
  }

  // SWITCH LOGIN / REGISTER

  switchForm() {

    this.isLogin = !this.isLogin;

  }


  // LOGIN ROLE CHANGE

  onLoginRoleChange() {

    const role = this.loginForm.get('userType')?.value;

    const handloom = this.loginForm.get('handloomName');
    const username = this.loginForm.get('userName');
    const phone = this.loginForm.get('phoneNo');

    handloom?.clearValidators();
    username?.clearValidators();
    phone?.clearValidators();

    if (role === 'admin') {

      handloom?.setValidators([
        Validators.required
      ]);

      username?.reset('');
      phone?.reset('');

    } else {

      username?.setValidators([
        Validators.required
      ]);

      phone?.setValidators([
        Validators.required,
        Validators.pattern(/^[6-9][0-9]{9}$/)
      ]);

      handloom?.setValidators([
        Validators.required
      ]);

    }

    handloom?.updateValueAndValidity();
    username?.updateValueAndValidity();
    phone?.updateValueAndValidity();

  }


  // REGISTER ROLE CHANGE

  onRegisterRoleChange() {

    const role = this.registerForm.get('userType')?.value;

    const handloom = this.registerForm.get('handloomName');
    const gst = this.registerForm.get('gstNo');
    const username = this.registerForm.get('userName');
    const phone = this.registerForm.get('phoneNo');

    handloom?.clearValidators();
    gst?.clearValidators();
    username?.clearValidators();
    phone?.clearValidators();

    handloom?.setValidators([
      Validators.required
    ]);

    if (role === 'admin') {

      gst?.setValidators([
        Validators.required,
        // Validators.pattern(
        //   /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/
        // )
      ]);

      username?.reset('');
      phone?.reset('');

    } else {

      username?.setValidators([
        Validators.required
      ]);

      phone?.setValidators([
        Validators.required,
        Validators.pattern(/^[6-9][0-9]{9}$/)
      ]);

      gst?.reset('');

    }

    handloom?.updateValueAndValidity();
    gst?.updateValueAndValidity();
    username?.updateValueAndValidity();
    phone?.updateValueAndValidity();

  }


  // LOGIN

  login() {

    this.onLoginRoleChange();
    const loginData = this.loginForm.getRawValue();
    if (loginData.userType === 'admin') {

       this.adminLoginMethod(this.loginForm.value);

    } else {

      this.loginEmployee(this.loginForm.value);

    }
  }


  // REGISTER

  register() {
    this.onRegisterRoleChange();

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;

    }

    const registerData = this.registerForm.getRawValue();

    console.log('Registration Data:', registerData);

    if (registerData.userType === 'admin') {
      this.createAdminRegistration(this.registerForm.value);
    } else {

      console.log('Employee Registration:', {
        userName: registerData.userName,
        phoneNo: Number(registerData.phoneNo),
        handloomName: registerData.handloomName,
        password: registerData.password,
        userType: registerData.userType
      });

    }
  }


  //admin registration.
  createAdminRegistration = (formData:any) =>{
    this.genericData.openLoader();
    this.genericApi.adminRegistration(formData).subscribe((res:any)=>{
      this.genericData.hideLoader();
      if(res?.token){
        this.genericData.setSessionToken(res.token);
        this.genericData.setSessionAdminData({handloomName:formData.handloomName});
        this.router.navigate(['admin-dashboard']);
      }
    },(er)=>{
      console.error(er);
      setTimeout(() => {  
        this.genericData.hideLoader(); 
      },10);
     
    })

  }

  //admin login
  adminLoginMethod = (formData:any) =>{
    this.genericData.openLoader();
    this.genericApi.adminLogin(formData).subscribe((res:any)=>{
      if(res?.token){
        this.genericData.setSessionToken(res.token);
        this.genericData.setSessionAdminData({handloomName:formData.handloomName});
        this.genericData.hideLoader();
        this.router.navigate(['admin-dashboard']);
      }
    },er=>{
      this.genericData.hideLoader();
      this.cdr.detectChanges();
      console.error(er)
    })
  }

  loginEmployee = (formData:any) =>{
    this.genericData.openLoader();
    this.genericApi.employeeLogin(formData).subscribe((res:any)=>{
      this.genericData.setSessionToken(res.token);
      this.genericData.setUserPhoto(res.userPhoto);
      this.genericData.setSessionAdminData({handloomName:formData.userName});
      this.genericData.hideLoader();  
      this.router.navigate(['admin-dashboard']);
    },er=>{
      this.genericData.hideLoader();
      this.cdr.detectChanges();
      console.error(er)
    })
  }
}
