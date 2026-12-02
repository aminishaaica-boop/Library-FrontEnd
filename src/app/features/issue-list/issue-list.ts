import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { LibraryService } from '../../services/library-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-issue-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './issue-list.html'
})
export class IssueList implements OnInit {
  private service = inject(LibraryService);
  private router = inject(Router);
  private toastr = inject(ToastService);

  issues = signal<any[]>([]);

  ngOnInit(): void {
    this.loadIssues();
  }

  loadIssues(): void {
    this.service.getAllIssues().subscribe({
      next: (data) => this.issues.set(data),
      error: () => this.toastr.error('Failed to load the list')
    });
  }

  edit(id: number): void {
    this.router.navigate(['/issue-form', id]);
  }

  delete(id: number): void {
    if (!confirm('Delete this record?')) {
      return;
    }

    this.service.deleteIssue(id).subscribe({
      next: () => {
        this.toastr.success('Deleted successfully');
        this.loadIssues();
      },
      error: () => this.toastr.error('Delete failed')
    });
  }
}