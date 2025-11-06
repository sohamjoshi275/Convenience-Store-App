import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent {
  categoryId!: number;
  products: string[] = [];

  categoryMap: any = {
    1: ['Coca Cola', 'Pepsi', 'Sprite'],
    2: ['Lays', 'Kurkure', 'Parle-G'],
    3: ['Dettol', 'Lifebuoy', 'Dove'],
    4: ['Rice', 'Flour', 'Oil']
  };

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit() {
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));
    this.products = this.categoryMap[this.categoryId] || [];
  }

  goToProduct(name: string) {
    this.router.navigate(['/product', name]);
  }
}