import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IGeneric } from '../../../application/interface/generic.repository';
import { VotingUseCase } from '../../../application/use-cases/voting.use-case';
import { IVoting } from '../../../domain/entities/voting';

@Component({
  selector: 'app-voting-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './voting-create.component.html',
  styleUrl: './voting-create.component.scss'
})
export class VotingCreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private votingUseCase = inject(VotingUseCase);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  votingForm!: FormGroup;
  loading = false;
  userId = '';
  
  // Mock data para usuarios - en producción vendría de un servicio
  availableUsers: Array<{id: string; name: string; email: string}> = [];
  selectedUserIds: string[] = [];
  searchTerm = '';

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.userId = localStorage.getItem('user_id') || '';
    }
    this.initForm();
    this.loadUsers();
  }

  private initForm(): void {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);

    this.votingForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: ['', [Validators.maxLength(1000)]],
      question: ['', [Validators.required, Validators.maxLength(500)]],
      startDate: [this.toInputDateTime(tomorrow), Validators.required],
      endDate: [this.toInputDateTime(nextWeek), Validators.required],
      options: this.fb.array([
        this.fb.control('Sí', Validators.required),
        this.fb.control('No', Validators.required)
      ])
    }, { validators: this.dateRangeValidator });
  }

  private dateRangeValidator(group: FormGroup): {[key: string]: boolean} | null {
    const start = group.get('startDate')?.value;
    const end = group.get('endDate')?.value;
    
    if (start && end && new Date(start) >= new Date(end)) {
      return { dateRange: true };
    }
    return null;
  }

  private toInputDateTime(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  private loadUsers(): void {
    // Mock data - en producción llamarías a un UserUseCase
    this.availableUsers = [
      { id: '1', name: 'Juan Pérez', email: 'juan@example.com' },
      { id: '2', name: 'María García', email: 'maria@example.com' },
      { id: '3', name: 'Carlos López', email: 'carlos@example.com' },
      { id: '4', name: 'Ana Martínez', email: 'ana@example.com' },
      { id: '5', name: 'Luis Rodríguez', email: 'luis@example.com' }
    ];
  }

  get filteredUsers() {
    if (!this.searchTerm) return this.availableUsers;
    const term = this.searchTerm.toLowerCase();
    return this.availableUsers.filter(u => 
      u.name.toLowerCase().includes(term) || 
      u.email.toLowerCase().includes(term)
    );
  }

  toggleUserSelection(userId: string): void {
    const index = this.selectedUserIds.indexOf(userId);
    if (index > -1) {
      this.selectedUserIds.splice(index, 1);
    } else {
      this.selectedUserIds.push(userId);
    }
  }

  isUserSelected(userId: string): boolean {
    return this.selectedUserIds.includes(userId);
  }

  selectAllUsers(): void {
    this.selectedUserIds = this.filteredUsers.map(u => u.id);
  }

  clearSelection(): void {
    this.selectedUserIds = [];
  }

  onSubmit(): void {
    if (this.votingForm.invalid) {
      Object.keys(this.votingForm.controls).forEach(key => {
        this.votingForm.get(key)?.markAsTouched();
      });
      return;
    }

    if (this.selectedUserIds.length === 0) {
      alert('Debes seleccionar al menos un destinatario');
      return;
    }

    this.loading = true;
    const formValue = this.votingForm.value;
    
    const createData: IVoting.CreateVoting = {
      title: formValue.title,
      description: formValue.description || '',
      question: formValue.question,
      createdById: this.userId,
      options: formValue.options,
      startDate: new Date(formValue.startDate).toISOString(),
      endDate: new Date(formValue.endDate).toISOString()
    };

    this.votingUseCase.create(createData).subscribe({
      next: (response: IGeneric.Response<string>) => {
        if (response.success && response.data) {
          // Agregar destinatarios
          const addRecipientsData: IVoting.AddRecipients = {
            votingId: response.data,
            recipientIds: this.selectedUserIds
          };

          this.votingUseCase.addRecipients(addRecipientsData).subscribe({
            next: () => {
              this.loading = false;
              alert('Votación creada exitosamente');
              this.router.navigate(['/panel']);
            },
            error: (err) => {
              this.loading = false;
              console.error('Error adding recipients', err);
              alert('Votación creada pero falló al agregar destinatarios');
            }
          });
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('Error creating voting', err);
        alert('Error al crear la votación');
      }
    });
  }

  onCancel(): void {
    if (confirm('¿Seguro que deseas cancelar? Se perderán los cambios no guardados.')) {
      this.router.navigate(['/panel']);
    }
  }

  getErrorMessage(fieldName: string): string {
    const control = this.votingForm.get(fieldName);
    if (!control || !control.touched) return '';

    if (control.hasError('required')) return 'Este campo es requerido';
    if (control.hasError('maxlength')) {
      const max = control.getError('maxlength').requiredLength;
      return `Máximo ${max} caracteres`;
    }
    return '';
  }
}
