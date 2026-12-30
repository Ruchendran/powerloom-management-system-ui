import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { GenericData } from './services/generic-data';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const genericData = inject(GenericData);
  const token = genericData.getSessionToken();
  if (!token) {
    router.navigate(['/authentification']);
    return false;
  } 
  return true;
};
