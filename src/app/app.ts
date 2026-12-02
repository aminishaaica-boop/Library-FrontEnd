import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastService } from './services/toast-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <router-outlet></router-outlet>

    <div style="position: fixed; top: 80px; right: 15px; z-index: 9999; width: 300px;">
      @for (t of toastService.toasts(); track t.id) {
        <div class="alert shadow mb-2 border-0"
             [class.alert-success]="t.type === 'success'"
             [class.alert-danger]="t.type === 'error'">
          {{ t.type === 'success' ? '✅' : '❌' }} {{ t.text }}
        </div>
      }
    </div>
  `
})
export class App {
  toastService = inject(ToastService);
}