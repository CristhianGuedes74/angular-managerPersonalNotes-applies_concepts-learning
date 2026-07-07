import { Routes } from '@angular/router';
import { NotePage } from './note/pages/note-page/note-page';
import { loginGuard } from './guards/login-guard';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  {
    path: "login",
    loadComponent: () => import("./auth/pages/login-page/login-page"),
    canActivate: [loginGuard],
  },
  {
    path: "register",
    loadComponent: () => import("./auth/pages/register-page/register-page"),
    canActivate: [loginGuard],
  },
  {
    path: "note",
    canActivate: [authGuard],
    children: [
      {
        path: "",
        component: NotePage,
      },
      {
        path: "new",
        loadComponent: () => import("./note/pages/forms/note-new-form-page/note-new-form-page"),
        // canActivate: [authGuard],
      },
      {
        path: ":id",
        loadComponent: () => import("./note/pages/note-detail-page/note-detail-page"),
        // canActivate: [authGuard],
      },
      {
        path: ":id/edit",
        loadComponent: () => import("./note/pages/forms/note-edit-form-page/note-edit-form-page"),
        // canActivate: [authGuard],
      },
      {
        path: "admin",
        loadComponent: () => import("./note/pages/note-admin-page/note-admin-page"),
        canActivate: [roleGuard(["admin"])],
      },
    ],
  },
  {
    path: "profile",
    loadChildren: () => import("./user/pages/user-profile-page/user-profile-page"),
    canActivate: [authGuard],
  },
  {
    path: "",
    pathMatch: 'full',
    redirectTo: "note",
  },
  {
    path: "**",
    redirectTo: "note"
  },
];
