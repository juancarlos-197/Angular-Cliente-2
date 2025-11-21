import { ListarProductoComponent } from './components/listar-producto/listar-producto.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
     {
        path: '',
        loadComponent: () =>
            import('./components/listar-producto/listar-producto.component').then(l => l.ListarProductoComponent)
    },
     {
        path: 'crear-producto',
        loadComponent: () =>
            import('./components/crear-producto/crear-producto.component').then(c => c.CrearProductoComponent)
    },
    {
        path: 'editar-producto/:id',
        loadComponent: () =>
            import('./components/crear-producto/crear-producto.component').then(c => c.CrearProductoComponent)
    },
     {
        path: '**',
        redirectTo: '',
        pathMatch:'full'
    }
];
