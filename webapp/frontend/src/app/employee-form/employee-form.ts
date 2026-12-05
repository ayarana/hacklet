import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Employee, EmployeeInput, EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.scss',
})
export class EmployeeForm {
  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private dialogRef = inject(MatDialogRef<EmployeeForm, boolean>);
  protected employee = inject<Employee | null>(MAT_DIALOG_DATA);

  protected saving = signal(false);
  protected errorMsg = signal('');

  protected form = this.fb.nonNullable.group({
    name: [this.employee?.name ?? '', [Validators.required, Validators.maxLength(100)]],
    job_title: [this.employee?.job_title ?? '', [Validators.required, Validators.maxLength(100)]],
    department: [this.employee?.department ?? '', [Validators.required, Validators.maxLength(100)]],
    corporate_email: [this.employee?.corporate_email ?? '', [Validators.required, Validators.email, Validators.maxLength(255)]],
    corporate_phone: [this.employee?.corporate_phone ?? '', Validators.maxLength(20)],
    wage: [this.employee?.wage ?? '', [Validators.required, Validators.min(0.01)]],
    cpf: [this.employee?.cpf ?? '', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    personal_phone: [this.employee?.personal_phone ?? '', Validators.maxLength(20)],
    address: [this.employee?.address ?? '', Validators.maxLength(255)],
  });

  protected save() {
    if (this.form.invalid || this.saving()) {
      return;
    }
    this.saving.set(true);
    this.errorMsg.set('');

    const v = this.form.getRawValue();
    const data: EmployeeInput = {
      name: v.name.trim(),
      job_title: v.job_title.trim(),
      department: v.department.trim(),
      corporate_email: v.corporate_email.trim(),
      corporate_phone: v.corporate_phone.trim() || null,
      wage: Number(v.wage),
      cpf: v.cpf,
      personal_phone: v.personal_phone.trim() || null,
      address: v.address.trim() || null,
    };

    const request = this.employee
      ? this.employeeService.update(this.employee.id, data)
      : this.employeeService.create(data);

    request.subscribe({
      next: () => this.dialogRef.close(true),
      error: (err) => {
        this.saving.set(false);
        this.errorMsg.set(err.error?.error ?? 'Could not reach the server');
      },
    });
  }
}
