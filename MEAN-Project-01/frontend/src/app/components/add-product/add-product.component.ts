import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {

  product = {
    name: '',
    description: '',
    manufacturer: '',
    manufactureDate: '',
    price: 0,
    quantity: 0
  };

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  addProduct() {
    this.productService.addProduct(this.product).subscribe({
      next: () => {
        alert('Product added successfully');
        this.router.navigate(['/view']);
      },
      error: (err) => {
        console.error(err);
        alert('Error adding product');
      }
    });
  }
}

