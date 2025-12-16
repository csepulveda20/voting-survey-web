import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { IGeneric } from '../../../application/interface/generic.repository';
import { VotingUseCase } from '../../../application/use-cases/voting.use-case';
import { IVoting } from '../../../domain/entities/voting';

@Component({
  selector: 'app-panel',
  imports: [CommonModule],
  templateUrl: './panel.component.html',
  styleUrl: './panel.component.scss'
})
export class PanelComponent implements OnInit {
  private votingUseCase = inject(VotingUseCase);
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);

  isAdmin = false;
  userId = '';
  loading = true;
  votingList: IVoting.VotingListItemDto[] = [];
  dashboardSummary = { upcoming: 0, active: 0, closed: 0 };
  summaryCards: Array<{label: string; value: number; icon: string}> = [];
  
  currentPage = 1;
  pageSize = 10;
  totalItems = 0;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.detectRole();
      this.loadData();
    }
  }

  private detectRole(): void {
    const role = localStorage.getItem('access_role');
    this.userId = localStorage.getItem('user_id') || '';
    this.isAdmin = role === 'admin';
  }

  private loadData(): void {
    if (this.isAdmin) {
      this.loadAdminData();
    } else {
      this.loadResidentData();
    }
  }

  private loadAdminData(): void {
    this.loading = true;
    
    // Load dashboard summary
    this.votingUseCase.dashboardSummary(this.userId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.dashboardSummary = response.data;
          this.summaryCards = [
            { label: 'Próximamente', value: response.data.upcoming, icon: '📅' },
            { label: 'Activas', value: response.data.active, icon: '✅' },
            { label: 'Finalizadas', value: response.data.closed, icon: '🔒' }
          ];
        }
      },
      error: (err) => console.error('Error loading dashboard summary', err)
    });

    // Load votings created by admin
    const query: IGeneric.QueryParamsFilter = {
      PageNumber: this.currentPage,
      PageSize: this.pageSize
    };

    this.votingUseCase.listByCreator({ creatorId: this.userId, query }).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.data) {
          this.votingList = response.data.items || [];
          this.totalItems = response.data.totalCount || 0;
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('Error loading votings', err);
      }
    });
  }

  private loadResidentData(): void {
    this.loading = true;
    const query: IGeneric.QueryParamsFilter = {
      PageNumber: this.currentPage,
      PageSize: this.pageSize
    };

    this.votingUseCase.listForRecipient({ userId: this.userId, query }).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.data) {
          this.votingList = response.data.items || [];
          this.totalItems = response.data.totalCount || 0;
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('Error loading votings', err);
      }
    });
  }

  onCreateVoting(): void {
    this.router.navigate(['/voting/create']);
  }

  onViewVoting(voting: IVoting.VotingListItemDto): void {
    // TODO: Navigate to voting detail
    console.log('View voting', voting);
  }

  getStateClass(state: string): string {
    const stateMap: Record<string, string> = {
      'Upcoming': 'tag-warning',
      'Active': 'tag-success',
      'Closed': 'tag-error'
    };
    return stateMap[state] || 'tag-neutral';
  }

  getStateText(state: string): string {
    const textMap: Record<string, string> = {
      'Upcoming': 'Próximamente',
      'Active': 'Activa',
      'Closed': 'Finalizada'
    };
    return textMap[state] || state;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
