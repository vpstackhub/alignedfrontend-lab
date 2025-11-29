import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Client {
  id?: number;
  fullName: string;
  email: string;
  password?: string;
  isAdmin: boolean;      
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private apiUrl = `${environment.apiUrl}/clients`;

  constructor(private http: HttpClient) {}

  /** 🔹 Register new user */
  register(client: Client): Observable<string> {
    return this.http.post(`${environment.apiUrl}/auth/register`, client, { responseType: 'text' });
  }

  /** 🔹 Login user and receive JWT token */
login(credentials: { email: string; password: string }) {
  // backend returns { token: "..." }
  return this.http.post<{ token: string }>(
    `${environment.apiUrl}/auth/login`,
    credentials
  );
}

  /** 🔹 Fetch current logged-in client using JWT */
  getCurrentClient(): Observable<Client> {
  const token = localStorage.getItem('jwt');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  return this.http.get<Client>(`${this.apiUrl}/me`, { headers });
}

/** 🔹 Get all clients (admin only) */
getAllClients(token: string): Observable<Client[]> {
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.get<Client[]>(`${this.apiUrl}`, { headers });
}

/** 🔹 Update a client (admin action) */
updateClient(id: number, client: Client, token: string): Observable<Client> {
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.put<Client>(`${this.apiUrl}/${id}`, client, { headers });
}

/** 🔹 Delete a client */
deleteClient(id: number, token: string): Observable<void> {
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
}

logout(): void {
  localStorage.removeItem('jwt'); // remove the saved token
}

getAllBalances() {
  return this.http.get<any[]>(`${this.apiUrl}/balance/all`);
}

getClientBalance(clientId: number) {
    // base endpoint for balances is /api/balance, not /api/clients/balance
    return this.http.get<any>(`${environment.apiUrl}/balance/client/${clientId}`);
  }

  usedSession(clientId: number) {
    return this.http.put<any>(`${environment.apiUrl}/balance/usedSession/${clientId}`, {});
  }

  getActiveBalancesForClient(clientId: number) {
    return this.http.get<any[]>(
      `${environment.apiUrl}/balance/client/${clientId}/active`
    );
  }

  // ✔ Get ALL balances for a client
  getBalancesByClientId(clientId: number) {
    return this.http.get<any[]>(
      `${environment.apiUrl}/balance/client/${clientId}`
    );
  }

  // ✔ Mark ONE session as used for a specific package
  
  useOneSession(balanceId: number) {
    return this.http.put(
      `${environment.apiUrl}/balance/${balanceId}/use-one`,
      {}
    );
  }
}
