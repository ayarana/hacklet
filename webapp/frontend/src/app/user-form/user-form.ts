import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Employee } from '../employee.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private dialogRef = inject(MatDialogRef<UserForm, boolean>);
  protected employee = inject<Employee>(MAT_DIALOG_DATA);

  protected saving = signal(false);
  protected errorMsg = signal('');
  protected showPassword = signal(false);

  protected form = this.fb.nonNullable.group({
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
    role: ['employee' as 'admin' | 'employee', Validators.required],
  });

  protected save() {
    if (this.form.invalid || this.saving()) {
      return;
    }
    this.saving.set(true);
    this.errorMsg.set('');

    const { password, role } = this.form.getRawValue();
    this.userService.create(this.employee.id, password, role).subscribe({
      next: () => this.dialogRef.close(true),
      error: (err) => {
        this.saving.set(false);
        this.errorMsg.set(err.error?.error ?? 'Could not reach the server');
      },
    });
  }
}
