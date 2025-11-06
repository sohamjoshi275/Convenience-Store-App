import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent {
  productName!: string;

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.productName = params.get('id')!;
    });
  }

  constructor(private route: ActivatedRoute) { }
}
