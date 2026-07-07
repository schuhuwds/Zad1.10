import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyDataTable, TableColumn, TableData } from 'my-data-table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MyDataTable],
  template: `
    <div class="app-container">
      <header>
        <h1> Главное приложение</h1>
        <p>Компонент таблицы из библиотеки <strong>my-data-table</strong></p>
      </header>
      
      <main>
        <lib-data-table
          [title]="' Список сотрудников компании'"
          [columns]="tableColumns"
          [data]="tableData"
        />
      </main>
    </div>
  `,
  styles: `
    .app-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 12px;
      margin-bottom: 30px;
      text-align: center;
    }

    header h1 {
      margin: 0;
      font-size: 2rem;
      font-weight: 600;
    }

    header p {
      margin: 10px 0 0;
      opacity: 0.9;
      font-size: 1.1rem;
    }

    main {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
  `
})
export class AppComponent {
  tableColumns: TableColumn[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Имя сотрудника' },
    { key: 'position', label: 'Должность' },
    { key: 'department', label: 'Отдел' },
    { key: 'email', label: 'Email' },
    { key: 'salary', label: 'Зарплата' }
  ];

  tableData: TableData[] = [
    {
      id: 1,
      name: 'Иван Иванов',
      position: 'Senior Developer',
      department: 'Разработка',
      email: 'ivan.ivanov@company.com',
      salary: '150 000 ₽'
    },
    {
      id: 2,
      name: 'Мария Петрова',
      position: 'Project Manager',
      department: 'Управление проектами',
      email: 'maria.petrova@company.com',
      salary: '180 000 ₽'
    },
    {
      id: 3,
      name: 'Алексей Смирнов',
      position: 'UI/UX Designer',
      department: 'Дизайн',
      email: 'alexey.smirnov@company.com',
      salary: '130 000 ₽'
    },
    {
      id: 4,
      name: 'Елена Козлова',
      position: 'QA Engineer',
      department: 'Тестирование',
      email: 'elena.kozlova@company.com',
      salary: '110 000 ₽'
    },
    {
      id: 5,
      name: 'Дмитрий Волков',
      position: 'DevOps Engineer',
      department: 'Инфраструктура',
      email: 'dmitry.volkov@company.com',
      salary: '160 000 ₽'
    },
    {
      id: 6,
      name: 'Анна Соколова',
      position: 'Data Analyst',
      department: 'Аналитика',
      email: 'anna.sokolova@company.com',
      salary: '140 000 ₽'
    },
    {
      id: 7,
      name: 'Сергей Морозов',
      position: 'Backend Developer',
      department: 'Разработка',
      email: 'sergey.morozov@company.com',
      salary: '155 000 ₽'
    }
  ];
}