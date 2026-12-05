import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { AuthService } from '../auth.service';
import { Employee, EmployeeService } from '../employee.service';
import { EmployeeForm } from '../employee-form/employee-form';
import { UserForm } from '../user-form/user-form';

const publicColumns = ['name', 'job_title', 'department', 'corporate_email', 'corporate_phone'];
const adminColumns = ['wage', 'cpf', 'personal_phone', 'address', 'is_active', 'actions'];

@Component({
  selector: 'app-employees',
  imports: [MatTableModule, MatCardModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './employees.html',
  styleUrl: './employees.scss',
})
export class Employees {
  private employeeService = inject(EmployeeService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  protected auth = inject(AuthService);

  protected employees = signal<Employee[]>([]);
  protected loading = signal(true);
  protected errorMsg = signal('');

  protected columns = computed(() =>
    this.auth.isAdmin() ? [...publicColumns, ...adminColumns] : publicColumns
  );

  constructor() {
    this.load();
  }

  protected load() {
    this.employeeService.list().subscribe({
      next: (rows) => {
        this.employees.set(rows);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err.error?.error ?? 'Could not reach the server');
      },
    });
  }

  protected openForm(employee: Employee | null) {
    this.dialog
      .open(EmployeeForm, { data: employee })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) {
          this.load();
        }
      });
  }

  protected openUserForm(employee: Employee) {
    this.dialog
      .open(UserForm, { data: employee })
      .afterClosed()
      .subscribe((created) => {
        if (created) {
          this.snackBar.open(`User created for ${employee.name}`, 'Close', { duration: 4000 });
        }
      });
  }

  protected terminate(employee: Employee) {
    if (!confirm(`Terminate ${employee.name}? Their access will be revoked.`)) {
      return;
    }
    this.employeeService.terminate(employee.id).subscribe({
      next: () => this.load(),
      error: (err) => this.errorMsg.set(err.error?.error ?? 'Could not reach the server'),
    });
  }
}
