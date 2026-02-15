import { Component, Input } from '@angular/core';
import { Recipe } from '../../recipes.model';

@Component({
  selector: 'app-recipe-item',
  templateUrl: './recipe-item.component.html',
  styleUrls: ['./recipe-item.component.css'],
})
export class RecipeItemComponent {
  recipe1 = new Recipe('A', 'd', 'd');
  @Input('recipeEl') recipe: Recipe = this.recipe1;
}
