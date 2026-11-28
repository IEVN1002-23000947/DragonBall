import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IHeroes } from '../heroes';
import { DragonballService } from '../dragonball';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  imageWidth: number = 40;
  imageMargin: number = 2;
  muestraImage: boolean = true;
  listFilter: string = '';
  cargando: boolean = true;
  errorMensaje: string = '';

  heroes: IHeroes[] = [];

  constructor(
    private dragonballService: DragonballService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.dragonballService.getPersonajes(100).subscribe({
      next: (response) => {
        this.heroes = response.items;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al consumir la API:', err);
        this.errorMensaje = 'No se pudieron cargar los personajes de la API.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }
}