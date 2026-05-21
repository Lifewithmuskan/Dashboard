import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { UserService } from '../../services/user';

import { User } from '../../models/user.model';

import { UserFormComponent } from '../user-form/user-form';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    UserFormComponent,FormsModule
  ],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboardComponent implements OnInit {

  users: User[] = [];
  searchText = '';
 
  filteredUsers: User[] = [];
  currentPage = 1;
  itemsPerPage = 5;
  chart: any;

  chartJs: any;

  showModal = false;
  showChart = false;
showList = false;

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadChart();

    this.userService.users$
      .subscribe(users => {

        this.users = [...users];
        this.filteredUsers = [...users];

        this.updateChart();

        this.cdr.detectChanges();

      });

  }

  openModal() {

    this.showModal = true;

  }
get paginatedUsers() {

  const startIndex =
    (this.currentPage - 1)
    * this.itemsPerPage;

  return this.filteredUsers.slice(
    startIndex,
    startIndex + this.itemsPerPage
  );

}
  closeModal() {

    this.showModal = false;

  }
toggleChart() {

  this.showChart = !this.showChart;

  if (this.showChart) {

    setTimeout(() => {

      if (!this.chart) {

        this.createChart();

      }

      this.updateChart();

    }, 100);

  }

}

toggleList() {

  this.showList = !this.showList;

}
filterUsers() {

  this.filteredUsers =
    this.users.filter(user =>

      user.name
        .toLowerCase()
        .includes(
          this.searchText.toLowerCase()
        )

      ||

      user.email
        .toLowerCase()
        .includes(
          this.searchText.toLowerCase()
        )

      ||

      user.role
        .toLowerCase()
        .includes(
          this.searchText.toLowerCase()
        )

    );

}

deleteUser(id: string) {

  const confirmDelete = confirm(
    'Are you sure you want to delete this candidate?'
  );

  if (confirmDelete) {

    this.userService.deleteUser(id);

    alert('Candidate deleted successfully');

  }

}

  async loadChart() {

    const chartModule = await import(
      'chart.js/auto'
    );

    this.chartJs = chartModule.default;

    this.createChart();

  }
async createChart() {

  await this.loadChart();

  const canvas = document.getElementById(
    'roleChart'
  ) as HTMLCanvasElement;

  if (!canvas) return;

  this.chart = new this.chartJs(canvas, {

    type: 'pie',

    data: {

      labels: [
        'Admin',
        'Editor',
        'Viewer'
      ],

      datasets: [
        {
          data: [0, 0, 0]
        }
      ]

    }

  });

}

  updateChart() {

    if (!this.chart) return;

    const admin = this.users.filter(
      user => user.role === 'Admin'
    ).length;

    const editor = this.users.filter(
      user => user.role === 'Editor'
    ).length;

    const viewer = this.users.filter(
      user => user.role === 'Viewer'
    ).length;

    this.chart.data.datasets[0].data = [
      admin,
      editor,
      viewer
    ];

    this.chart.update();

  }

}