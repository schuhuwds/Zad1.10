import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TableColumn {
  key: string;
  label: string;
}

export interface TableData {
  [key: string]: any;
}

@Component({
  selector: 'lib-data-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-container">
      <h3>{{ title }}</h3>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th *ngFor="let col of columns">{{ col.label }}</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of data">
              <td *ngFor="let col of columns">{{ row[col.key] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="table-footer" *ngIf="data.length > 0">
        <span>Всего записей: {{ data.length }}</span>
      </div>
    </div>
  `,
  styles: `
    .table-container {
      padding: 20px;
      background: #f9f9f9;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h3 {
      margin-bottom: 15px;
      color: #333;
      font-weight: 500;
      font-size: 1.2rem;
    }

    .table-responsive {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    th {
      background: #6200ee;
      color: white;
      padding: 12px 15px;
      text-align: left;
      font-weight: 500;
      font-size: 14px;
    }

    td {
      padding: 12px 15px;
      border-bottom: 1px solid #eee;
      font-size: 14px;
      color: #333;
    }

    tr:hover td {
      background: #f5f5f5;
      cursor: pointer;
    }

    tr:last-child td {
      border-bottom: none;
    }

    .table-footer {
      margin-top: 15px;
      text-align: right;
      color: #666;
      font-size: 14px;
      padding: 8px 0;
    }
  `
})
export class MyDataTable {
  @Input() title: string = 'Таблица данных';
  @Input() columns: TableColumn[] = [];
  @Input() data: TableData[] = [];
}