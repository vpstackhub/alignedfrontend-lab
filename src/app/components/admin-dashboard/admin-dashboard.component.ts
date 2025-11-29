import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService, Client } from '../../services/client.service';
import { PackageDefinitionService } from '../../services/package-definition.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  clients: Client[] = [];
  token: string = '';
  loading = true;

  // Separate states
  selectedClientForEdit?: Client;
  selectedClientForPackages?: Client;

  clientPackages: any[] = [];

constructor(
  private clientService: ClientService,
  private packageService: PackageDefinitionService
) {}

  ngOnInit(): void {
    this.token = localStorage.getItem('jwt') || '';
    if (!this.token) return;

    this.loadClients();
  }

  loadClients() {
    this.clientService.getAllClients(this.token).subscribe({
      next: (data) => {
        this.clients = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading clients:', err);
        this.loading = false;
      }
    });
  }

  // ---------------------------------
  // View Packages (NO EDIT FORM)
  // ---------------------------------
  selectClient(c: Client) {
    this.selectedClientForEdit = undefined; // hide edit panel
    this.selectedClientForPackages = c;

    // 🔥 FIX — show ALL ACTIVE, NOT EXPIRED packages
    this.clientService.getActiveBalancesForClient(c.id!).subscribe({
      next: (data) => {
        this.clientPackages = Array.isArray(data) ? data : [data];
        console.log('📦 Active packages for client:', this.clientPackages);
      },
      error: (err) => console.error('Error loading client packages:', err)
    });
  }

  // ---------------------------------
  // Edit Client (NO PACKAGES PANEL)
  // ---------------------------------
  editClient(client: Client) {
    this.selectedClientForPackages = undefined; // hide packages panel
    this.selectedClientForEdit = { ...client };

    setTimeout(() => {
      document.querySelector('.edit-form')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100);
  }

  // Save edited client
  saveClient() {
    if (!this.selectedClientForEdit) return;

    const token = localStorage.getItem('jwt');
    if (!token) {
      alert('❌ Unauthorized — please log in again.');
      return;
    }

    this.clientService.updateClient(
      this.selectedClientForEdit.id!,
      this.selectedClientForEdit,
      token
    ).subscribe({
      next: () => {
        alert('✅ Client updated!');
        this.selectedClientForEdit = undefined;
        this.loadClients();
      },
      error: (err) => {
        console.error('❌ Error updating client:', err);
        alert('Update failed.');
      }
    });
  }

  deleteClient(id: number) {
    if (!confirm('Delete this client?')) return;

    this.clientService.deleteClient(id, this.token).subscribe({
      next: () => {
        this.clients = this.clients.filter(c => c.id !== id);
      },
      error: (err) => console.error('Error deleting client:', err)
    });
  }

  // ---------------------------------
  // Mark session used
  // ---------------------------------
  markSessionUsed(balanceId: number) {
    if (!confirm('Mark ONE session used for this package?')) return;

    this.clientService.useOneSession(balanceId).subscribe({
      next: () => {
        alert('✅ Session marked used!');
        if (this.selectedClientForPackages) {
          this.selectClient(this.selectedClientForPackages);
        }
      },
      error: (err) => {
        console.error('❌ Error marking session used:', err);
        alert('Could not mark session.');
      }
    });
  }

  getReadableName(key: string) {
    const pkg = this.packageService.getPackage(key);
    return pkg ? pkg.name : key;
  }
}
