import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LibraryService } from '../../services/library-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-issue-form',
  imports: [ReactiveFormsModule],
  templateUrl: './issue-form.html'
})
export class IssueForm implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(LibraryService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toastr = inject(ToastService);

  submitted = false;
  issueId = 0;           // 0 = new record, otherwise editing

  // reactive form model
  issueForm = this.fb.group({
    studentName: ['', Validators.required],
    studentId: ['', Validators.required],
    bookName: ['', Validators.required],
    authorName: ['', Validators.required],
    issueDate: ['', Validators.required],
    returnDate: ['', Validators.required]
  });

  get f() {
    return this.issueForm.controls;
  }

  ngOnInit(): void {
    // opened from Edit button: URL has an id, so fill the form
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.issueId = Number(id);

      this.service.getIssueById(this.issueId).subscribe({
        next: (data) => {
          this.issueForm.patchValue({
            studentName: data.studentName,
            studentId: data.studentId,
            bookName: data.bookName,
            authorName: data.authorName,
            issueDate: data.issueDate.substring(0, 10),
            returnDate: data.returnDate.substring(0, 10)
          });
        },
        error: () => {
          this.toastr.error('Record not found');
          this.router.navigate(['/issues']);
        }
      });
    }
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.issueForm.invalid) {
      return;
    }

    const body = this.issueForm.value;

    if (body.returnDate! < body.issueDate!) {
      this.toastr.error('Return date must be after issue date');
      return;
    }

    if (this.issueId > 0) {
      this.service.updateIssue(this.issueId, body).subscribe({
        next: () => {
          this.toastr.success('Updated successfully');
          this.router.navigate(['/issues']);
        },
        error: () => this.toastr.error('Update failed')
      });
    } else {
      this.service.addIssue(body).subscribe({
        next: () => {
          this.toastr.success('Book issued successfully');
          this.router.navigate(['/issues']);
        },
        error: () => this.toastr.error('Submit failed')
      });
    }
  }
}