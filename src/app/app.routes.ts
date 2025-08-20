import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/components/main-layout/main-layout.component';
import { AuthGuardService } from './services/auth-guard.service';
import { AuthenticatedGuard } from './auth/guards/authenticated.guard';

export const routes: Routes = [

    { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
    {
        path: 'auth/login',
        canActivate: [AuthenticatedGuard],
        loadComponent: () => import('./auth/components/login/login.component').then(m => m.LoginComponent)
    },
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: 'home',
                canActivate: [AuthGuardService],
                loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
            },
            {
                path: 'security',
                canActivate: [AuthGuardService],
                children: [
                    {
                        path: 'users',
                        loadComponent: () => import('./modules/users/components/main-users/main-users.component')
                            .then(m => m.MainUsersComponent)
                    },
                    // {
                    //     path: 'roles',
                    //     loadComponent: () => import('./modules/roles/components/main-roles/main-roles.component')
                    //         .then(m => m.MainRolesComponent)
                    // },
                    // {
                    //     path: 'menus',
                    //     loadComponent: () => import('./modules/menus/components/main-menus/main-menus.component')
                    //         .then(m => m.MainMenusComponent)
                    // }
                ]
            },
            {
                path: 'catalogs',
                canActivate: [AuthGuardService],
                children: [
                    {
                        path: 'products/:typeId',
                        loadComponent: () => import('./modules/products/components/main-products/main-products.component')
                            .then(m => m.MainProductsComponent)
                    },
                    {
                        path: 'suppliers',
                        loadComponent: () => import('./modules/suppliers/components/main-suppliers/main-suppliers.component')
                            .then(m => m.MainSuppliersComponent)
                    },
                    {
                        path: 'brands',
                        loadComponent: () => import('./modules/brands/components/main-brands/main-brands.component')
                            .then(m => m.MainBrandsComponent)
                    }
                ]
            },
            {
                path: 'workshop',
                canActivate: [AuthGuardService],
                loadComponent: () => import('./modules/workshop/components/main-workshop/main-workshop.component')
                    .then(m => m.MainWorkshopComponent)
            },
            // otras rutas aquí
        ]
    }
];
