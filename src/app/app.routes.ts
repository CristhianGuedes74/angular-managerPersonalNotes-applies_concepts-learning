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
    title: "Iniciar sesión | Gestor de Notas",
  },
  {
    path: "register",
    loadComponent: () => import("./auth/pages/register-page/register-page"),
    canActivate: [loginGuard],
    title: "Registrarse | Gestor de Notas",
  },
  {
    path: "note",
    canActivate: [authGuard],
    children: [
      {
        path: "",
        component: NotePage,
        title: "Gestor de Notas",
      },
      {
        path: ":id",
        loadComponent: () => import("./note/pages/note-detail-page/note-detail-page"),
        // canActivate: [authGuard],
        title: "Detalle de nota | Gestor de Notas",
      },
      {
        path: ":id/edit",
        loadComponent: () => import("./note/pages/forms/note-edit-form-page/note-edit-form-page"),
        // canActivate: [authGuard],
        title: "Editar nota | Gestor de Notas",
      },
      {
        path: "new",
        loadComponent: () => import("./note/pages/forms/note-new-form-page/note-new-form-page"),
        // canActivate: [authGuard],
        title: "Nueva nota | Gestor de Notas",
      },
      {
        path: "admin",
        loadComponent: () => import("./note/pages/note-admin-page/note-admin-page"),
        canActivate: [roleGuard(["admin"])],
        title: "Gestor de Notas (Administrador)",
      },
      {
        path: "**",
        redirectTo: ""
      },
    ],
  },
  {
    path: "profile",
    loadComponent: () => import("./user/pages/user-profile-page/user-profile-page"),
    canActivate: [authGuard],
    title: "Perfil | Gestor de Notas",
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
