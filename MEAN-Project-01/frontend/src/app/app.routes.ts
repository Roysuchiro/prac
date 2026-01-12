import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { ViewProductComponent } from './components/view-product/view-product.component';
import { EditProductComponent } from './components/edit-product/edit-product.component';
import { DeleteProductComponent } from './components/delete-product/delete-product.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add', component: AddProductComponent },
  { path: 'view', component: ViewProductComponent },
  { path: 'edit/:id', component: EditProductComponent },
  { path: 'delete', component: DeleteProductComponent }
];
