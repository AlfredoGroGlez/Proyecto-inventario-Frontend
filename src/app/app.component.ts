import { ChangeDetectorRef, Component, inject, } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoadingService } from './services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})  
export class AppComponent {
  title = 'inventario-frontend';
  public loading: boolean = false;

  private readonly _loadingService = inject(LoadingService);
  private readonly _changeDetectorRef = inject(ChangeDetectorRef);

  constructor() {
    this._loadingService.loading$.subscribe((isLoading) => {
      setTimeout(() => {
        this.loading = isLoading;
        this._changeDetectorRef.markForCheck();
      });
    });
  }


}
