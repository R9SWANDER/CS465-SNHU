/// Creates the individual user lines for the admin panel ///


import { Component, OnInit, Input, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { Authentication } from '../services/authentication';
import { Subscription } from 'rxjs';
import { UserData } from '../services/user-data';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-user-line',
  styleUrl: './user-line.css',
  templateUrl: './user-line.html',
})
export class UserLine implements OnInit {

  @Input('user') user: any;

  loginWatcher = false;
  private authSub!: Subscription;

  constructor(
    private router: Router, 
    private authenticationService: Authentication,
    private userData: UserData,
    private cdr: ChangeDetectorRef
  ) { }
    
 // Initialize the component and subscribe to authentication status
  ngOnInit(): void {
    
    this.authSub = this.authenticationService
    .authStatus$
    .subscribe(status => {
      this.loginWatcher = status;
      this.cdr.detectChanges();
    });

  }

 public promoteUser(user: User): void {
    this.userData.updateUserRole(user.userName, 'admin')
    .subscribe({
      next: () => {
        user.role = 'admin';
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Failed to Promote User', error);
        alert('Could not promote user, please try again.');
      }
    });
 }

 public demoteUser(user: User): void {
    this.userData.updateUserRole(user.userName, 'user')
      .subscribe({
        next: () => {
          user.role = 'user';
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          console.error('Failed to Demote User', error);
          alert('Could not demote user. Please try again.');
        }
      });
  }

  // Login check router
  public isLoggedIn() { 
    return this.authenticationService.isLoggedIn(); 
  }

  public isActive(userName: string) {
    return this.authenticationService.isActive(userName);
  }

  // Delete user button router
  public deleteUser(user: User): void {
    localStorage.removeItem('userName');
    localStorage.setItem('userName', user.userName);
    this.router.navigate(['delete-user']);
  }
}
