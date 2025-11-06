import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, map, Subject } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  searchInput = new Subject<string>();
  suggestions: string[] = [];
  allItems = ['Coca Cola', 'Pepsi', 'Sprite', 'Lays', 'Kurkure', 'Parle-G', 'Dettol', 'Lifebuoy', 'Dove', 'Rice', 'Flour', 'Oil'];
  // allItems = ['Coca Cola', 'Pepsi', 'Sprite', 'Lays', 'KitKat', 'Dettol', 'Dairy Milk', 'Parle-G', '5 Star', 'Maggi'];

  constructor(private router: Router) {
    this.searchInput.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term => term.toLowerCase())
    ).subscribe(term => {
      if (!term.trim()) {
        this.suggestions = [];
        return;
      }
      this.suggestions = this.allItems.filter(i => i.toLowerCase().includes(term));
    });
  }

  onSelect(item: string) {
    this.router.navigate(['/product', item]);
    this.suggestions = [];
  }
}
