import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientService, Client } from '../../services/client.service';
import { RouterLink } from '@angular/router';
import { PackageDefinitionService } from '../../services/package-definition.service';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './client-dashboard.component.html',
  styleUrls: ['./client-dashboard.component.css']
})
export class ClientDashboardComponent implements OnInit {

  client: Client | null = null;
  balances: any[] = [];
  loading = true;

  constructor(
    private clientService: ClientService,
    private packageService: PackageDefinitionService
  ) {}

  ngOnInit(): void {
    const stored = localStorage.getItem('user');
    if (!stored) {
      this.loading = false;
      return;
    }

    const user = JSON.parse(stored);
    this.client = user;

    this.clientService.getActiveBalancesForClient(user.id).subscribe({
      next: (data) => {
        this.balances = data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading balances', err);
        this.balances = [];
        this.loading = false;
      }
    });
  }

  // ==================================================
  // 🔹 Convert backend key → pretty name for display
  // ==================================================
  getReadableName(key: string): string {
    const normalized = this.normalizeKey(key);
    const pkg = this.packageService.getPackage(normalized);
    return pkg ? pkg.name : key;
  }

  // ==================================================
  // 🔹 Normalize old backend keys into proper keys
  // ==================================================
  private normalizeKey(key: string): string {

    if (key === 'private_single') return 'ws_private_single';
    if (key === 'private_5pack') return 'ws_private_5pack';
    if (key === 'private_10pack') return 'ws_private_10pack';

    if (key === 'group_single') return 'ws_group_single';
    if (key === 'group_5pack') return 'ws_group_5pack';
    if (key === 'group_10pack') return 'ws_group_10pack';

    if (key === 'duet_single') return 'ws_duet_single';
    if (key === 'duet_5pack') return 'ws_duet_5pack';

    return key; // already correct
  }
}
