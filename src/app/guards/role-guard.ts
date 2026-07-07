import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/services/auth-service';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return (route, state) =>{
    const authService = inject(AuthService)
    const router = inject(Router)

    if(authService.hasAnyRole(allowedRoles)){
      return true
    }

    router.navigate(["/note"],{
      queryParams: {
        error: "No puedes acceder a esta página con tu role actual"
      }
    })

    return false
  }
};
