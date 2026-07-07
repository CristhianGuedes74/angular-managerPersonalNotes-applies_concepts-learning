import { Routes } from '@angular/router';
import { NotePage } from './note/pages/note-page/note-page';

export const routes: Routes = [
  {
    path: "",
    pathMatch: 'full',
    redirectTo: "note"
  },
  {
    path: "login",
    loadComponent: () => import("./auth/pages/login-page/login-page")
  },
  {
    path: "register",
    loadComponent: () => import("./auth/pages/register-page/register-page")
  },
  {
    path: "note",
    component: NotePage,
  },
  {
    path: "note/admin",
    loadComponent: () => import("./note/pages/note-admin-page/note-admin-page")
  },
  {
    path: "note/new",
    loadComponent: () => import("./note/pages/forms/note-new-form-page/note-new-form-page")
  },
  {
    path: "note/:id/edit",
    loadComponent: () => import("./note/pages/forms/note-edit-form-page/note-edit-form-page")
  },
  {
    path: "profile",
    loadChildren: () => import("./user/pages/user-profile-page/user-profile-page")
  }
];
