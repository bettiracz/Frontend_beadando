import { Component } from '@angular/core';

import { CarListComponent } from './components/car-list/car-list';

@Component({
  selector: 'app-root',
  imports: [CarListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
