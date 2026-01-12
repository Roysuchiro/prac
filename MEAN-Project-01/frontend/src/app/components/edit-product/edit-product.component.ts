import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.css']
})
export class EditProductComponent implements OnInit {

  product!: Product;
  id!: string;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;

    this.productService.getProductById(this.id).subscribe({
      next: (data) => {
        this.product = {
          ...data,
          manufactureDate: data.manufactureDate
            ? data.manufactureDate.substring(0, 10)
            : ''
        };
        this.loading = false;
      },
      error: () => {
        alert('Product not found');
        this.router.navigate(['/view']);
      }
    });
  }

  updateProduct() {
    this.productService.updateProduct(this.id, this.product).subscribe(() => {
      alert('Product updated successfully');
      this.router.navigate(['/view']);
    });
  }
}

