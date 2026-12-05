import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../environments/environment';

export interface Session {
  role: 'admin' | 'employee';
  employeeId: number;
}

const storageKey = 'session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  readonly session = signal<Session | null>(this.loadSession());
  readonly isLoggedIn = computed(() => this.session() !== null);
  readonly isAdmin = computed(() => this.session()?.role === 'admin');

  login(login: string, password: string) {
    return this.http
      .post<Session>(`${environment.apiUrl}/auth/login`, { login, password })
      .pipe(tap((session) => this.saveSession(session)));
  }

  logout() {
    return this.http
      .post(`${environment.apiUrl}/auth/logout`, {})
      .pipe(tap(() => this.clearSession()));
  }

  clearSession() {
    localStorage.removeItem(storageKey);
    this.session.set(null);
  }

  private saveSession(session: Session) {
    localStorage.setItem(storageKey, JSON.stringify(session));
    this.session.set(session);
  }

  private loadSession(): Session | null {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as Session;
    } catch {
      return null;
    }
  }
}
