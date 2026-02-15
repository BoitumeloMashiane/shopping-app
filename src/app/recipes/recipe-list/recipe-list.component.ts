import { Component } from '@angular/core';
import { Recipe } from '../recipes.model';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css'],
})
export class RecipeListComponent {
  recipes: Recipe[] = [
    new Recipe(
      'Test Recipes',
      'Simply a test',
      'https://img.delicious.com.au/t_ZWZx_J/w759-h506-cfill/del/2016/09/lamb-leg-with-coriander-and-mint-chimichurri-35512-6.jpg',
    ),
    new Recipe(
      'Recipe 2',
      'very good',
      'https://img.delicious.com.au/vpxf18z-/w759-h506-cfill/del/2016/06/osso-easy-veal-osso-bucco-31678-3.jpg',
    ),
    new Recipe(
      'fave Recipe',
      'AMAZIIIIIIIIIIIIIIIIIIING',
      'https://img.delicious.com.au/t_ZWZx_J/w759-h506-cfill/del/2016/09/lamb-leg-with-coriander-and-mint-chimichurri-35512-6.jpg',
    ),
    new Recipe(
      'Rice and chiekcn',
      'Yummers',
      'https://img.delicious.com.au/vpxf18z-/w759-h506-cfill/del/2016/06/osso-easy-veal-osso-bucco-31678-3.jpg',
    ),
  ];
}
