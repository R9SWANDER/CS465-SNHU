/// Authentication service for handling user login, registration, and token management ///


import { inject, Service } from '@angular/core';
import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from '../services/trip-data';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class Authentication {

    private storage = inject(BROWSER_STORAGE) as Storage;
    private tripDataService = inject(TripData) as TripData;
    private authChanged = new BehaviorSubject<boolean>(false);
    public authStatus$ = this.authChanged.asObservable();

    // Setup our storage and service access 
    constructor() { 
      this.authChanged.next(this.isLoggedIn());
    } 


 
   // Variable to handle Authentication Responses 
   authResp: AuthResponse = new AuthResponse();
   // Get our token from our Storage provider. 
  // NOTE: For this application we have decided that we will name 
  // the key for our token 'travlr-token' 
  public getToken(): string { 
    let out: any; 
    out = this.storage.getItem('travlr-token'); 
 
    // Make sure we return a string even if we don't have a token 
    if(!out) 
    { 
      return ''; 
    } 
    return out; 
  } 
// Save our token to our Storage provider. 
  // NOTE: For this application we have decided that we will name 
  // the key for our token 'travlr-token' 
  public saveToken(token: string): void { 
    this.storage.setItem('travlr-token', token); 
    this.authChanged.next(true);
  } 
 
  // Logout of our application and remove the JWT from Storage 
  public logout(): void { 
    this.storage.removeItem('travlr-token'); 
    this.authChanged.next(false);
    console.log('Authentication::logout::User logged out');
  }
  // Boolean to determine  and the token is if we are logged in
  // still valid. Even if we have a token we will still have to  
  // reauthenticate if the token has expired 
  public isLoggedIn(): boolean { 
    const token: string = this.getToken(); 
    if (token) { 
      const payload = JSON.parse(atob(token.split('.')[1]));
       return payload.exp > (Date.now() / 1000); 
    } else { 
      return false; 
    } 
  } 

  public isAdmin(): boolean {
    if (this.isLoggedIn()) {
      if (this.getCurrentUser().role == 'admin') {
        return true;
      }
    }
    return false;
  }

  public isActive(userName: string): boolean {
    if (this.getCurrentUser().userName == userName) {
      return true;
    }
    else {
      return false;
    }
  }
 
  // Retrieve the current user. This function should only be called  
  // after the calling method has checked to make sure that the user 
  // isLoggedIn.  
  public getCurrentUser(): User { 
    const token: string = this.getToken(); 
    const { email, userName, role } = JSON.parse(atob(token.split('.')[1])); 
    return { email, userName, role } as User; 
  }
  // Login method that leverages the login method in tripDataService 
  // Because that method returns an observable, we subscribe to the  
  // result and only process when the Observable condition is satisfied  
  public login(user: User, passwd: string) : void { 
    this.tripDataService.login(user,passwd) 
      .subscribe({ 
        next: (value: any) => { 
          if(value) 
          { 
            console.log(value); 
            this.authResp = value; 
            this.saveToken(this.authResp.token); 
          } 
        }, 
        error: (error: any) => { 
          console.log('Error: ' + error); 
        } 
      }) 

  }
  // Register method that leverages the register method in 
  // tripDataService
  // Because that method returns an observable, we subscribe to the  
  // result and only process when the Observable condition is satisfied 
  // Uncomment the two console.log messages for additional debugging 
  // information. Please Note: This method is nearly identical to the 
  // login method because the behavior of the API logs a new user in 
  // immediately upon registration 
  public register(user: User, passwd: string) : void { 
    this.tripDataService.register(user,passwd) 
      .subscribe({ 
        next: (value: any) => { 
          if(value) 
          { 
            console.log(value); 
            this.authResp = value; 
            this.saveToken(this.authResp.token); 
          } 
        }, 
        error: (error: any) => { 
          console.log('Error: ' + error); 
        } 
      })
  }
}
