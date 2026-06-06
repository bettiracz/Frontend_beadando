import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { Car } from '../../models/car.model';
import { CarService } from '../../services/car.service';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './car-list.html',
  styleUrl: './car-list.scss',
})
export class CarListComponent implements OnInit {
  cars: Car[] = [];
  loading = true;
  error = '';

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.carService.getCars().subscribe({
      next: (cars) => {
        this.cars = cars;
        this.loading = false;
      },
      error: () => {
        this.error = 'Nem sikerült betölteni az autókat.';
        this.loading = false;
      },
    });
  }
}
