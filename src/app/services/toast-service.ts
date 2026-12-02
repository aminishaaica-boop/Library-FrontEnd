import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'error';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<ToastMessage[]>([]);
  private nextId = 1;

  success(text: string): void {
    this.show(text, 'success');
  }

  error(text: string): void {
    this.show(text, 'error');
  }

  private show(text: string, type: 'success' | 'error'): void {
    const id = this.nextId++;
    this.toasts.update((list) => [...list, { id, text, type }]);

    setTimeout(() => {
      this.toasts.update((list) => list.filter((t) => t.id !== id));
    }, 3000);
  }
}