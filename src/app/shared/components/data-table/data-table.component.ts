import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule } from 'primeng/paginator';
import { ToolbarModule } from 'primeng/toolbar';
import { TagModule } from 'primeng/tag';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  type?: 'text' | 'number' | 'date' | 'status' | 'action';
  width?: string;
}

export interface TableAction {
  label: string;
  icon: string;
  severity?: 'success' | 'info' | 'warn' | 'danger' | 'secondary';
  action: (row: any) => void;
  visible?: (row: any) => boolean;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    PaginatorModule,
    ToolbarModule,
    TagModule,
    StatusBadgeComponent
  ],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss'
})
export class DataTableComponent implements OnInit, OnChanges {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() actions: TableAction[] = [];
  @Input() loading: boolean = false;
  @Input() paginator: boolean = true;
  @Input() rowsPerPageOptions: number[] = [10, 20, 50, 100];
  @Input() rows: number = 20;
  @Input() globalFilter: boolean = true;
  @Input() exportable: boolean = false;
  @Input() selectable: boolean = false;
  @Input() selectionMode: 'single' | 'multiple' = 'single';

  @Output() onEdit = new EventEmitter<any>();
  @Output() onDelete = new EventEmitter<any>();
  @Output() onView = new EventEmitter<any>();
  @Output() onSelectionChange = new EventEmitter<any[]>();
  @Output() onExport = new EventEmitter<void>();

  filteredData = signal<any[]>([]);
  selectedItems: any[] = [];
  globalFilterValue = '';

  ngOnInit(): void {
    this.updateFilteredData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.updateFilteredData();
    }
  }

  private updateFilteredData(): void {
    this.filteredData.set(this.data && this.data.length > 0 ? [...this.data] : []);
  }

  getFilterFields(): string[] {
    return this.columns.map(c => c.field);
  }

  onGlobalFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.globalFilterValue = value;

    if (!value) {
      this.filteredData.set(this.data);
      return;
    }

    const filtered = this.data.filter(item => {
      return this.columns.some(col => {
        const fieldValue = this.getFieldValue(item, col.field);
        return fieldValue?.toString().toLowerCase().includes(value.toLowerCase());
      });
    });

    this.filteredData.set(filtered);
  }

  getFieldValue(obj: any, field: string): any {
    return field.split('.').reduce((o, p) => o?.[p], obj);
  }

  formatValue(value: any, type?: string): string {
    if (value === null || value === undefined) return '-';

    switch (type) {
      case 'date':
        return new Date(value).toLocaleDateString('fr-FR');
      case 'number':
        return typeof value === 'number' ? value.toFixed(2) : value;
      default:
        return value.toString();
    }
  }

  handleAction(action: TableAction, row: any): void {
    if (action.visible && !action.visible(row)) return;
    action.action(row);
  }

  isActionVisible(action: TableAction, row: any): boolean {
    return !action.visible || action.visible(row);
  }

  onSelectionChangeEvent(selection: any[]): void {
    this.selectedItems = selection;
    this.onSelectionChange.emit(selection);
  }

  exportData(): void {
    this.onExport.emit();
  }
}

