import { Component, OnInit } from '@angular/core';
import { Serie } from '../../models/serie';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];

  constructor(private seriesService: SeriesService) { }

  get averageSeasons(): number {
    if (this.series.length === 0) {
      return 0;
    }
    const total = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    return Math.round((total / this.series.length) * 100) / 100; // Redondear a 2 decimales
  }

  ngOnInit(): void {
    this.loadSeries();
  }

  private loadSeries(): void {
    this.seriesService.getSeries().subscribe({
      next: (data: Serie[]) => {
        this.series = data;
      },
      error: (error: any) => {
        console.error('Error loading series:', error);
      }
    });
  }
}