import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersSubject =
    new BehaviorSubject<any[]>([]);

  users$ =
    this.usersSubject.asObservable();

  apiUrl =
    'https://dashboard-za6f.onrender.com/candidates';

  constructor(private http: HttpClient) {

    this.fetchUsers();

  }

  fetchUsers() {

    this.http.get<any[]>(this.apiUrl)
      .subscribe(users => {

        this.usersSubject.next(users);

      });

  }
deleteUser(id: string) {

  this.http.delete(
    `${this.apiUrl}/${id}`
  )
  .subscribe(() => {

    this.fetchUsers();

  });

}

addUser(user: any) {

  this.http.post<any>(
    this.apiUrl,
    user
  )
  .subscribe({

    next: (newUser) => {

      const currentUsers =
        this.usersSubject.value;

      this.usersSubject.next([
        ...currentUsers,
        newUser
      ]);

    },

    error: (error) => {

      alert(
        error.error.message
      );

    }

  });

}

}