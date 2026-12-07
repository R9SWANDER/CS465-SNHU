# CS465-SNHU

This enhancement added the following changes:

---------------------------------------------------------------------------------------------------------------------------

Added feedback to the user login system 

Now displays an error when sign in is unsuccessful 

Fixed refresh issues with the login/logout button 

Fixed logout not effecting user access to admin features immediately 

Fixed warning in the angular terminal for an unused import 

Fixed EditTrip date form population 

The Date in EditTrip would not properly populate due to a data type mismatch previously, leaving the field blank upon edit. 

Added delete button and functionality for trips 

Delete-trip componenet added 

Delete button added to tirp cards 

Routed delete trip button to API 

Added .delete route to API endpoint 

Added delete trip functionality to the trips controller 

Added comments for every component in the app_admin files 

Removed unnecessary bug-fixing console logs and comments from all files in app_admin 

-------------------------------------------------------------------------------------

To use and test this project, follow the following instructions:

Download the entire project, and remember where you have placed it on your computer.

Open two terminals.

In the first terminal, used the command 'cd' to change the current directory to that of the project.

``` cd ~/travlr ```

Then, input the following command to start the back end of the app

``` npm start ```

The command should resolve in the terminal as shown:
<img width="872" height="200" alt="image" src="https://github.com/user-attachments/assets/711eaf2f-bdd9-4b58-a0f1-ff3730ae0bae" />

In the second terminal, use the cd command again to enter the directory of the SPA

``` cd ~/travlr/app_admin ```

Then, input the following command to start the SPA:

``` ng serve ```

The command should resolve in the terminal as shown:
<img width="771" height="356" alt="image" src="https://github.com/user-attachments/assets/7fbd87d5-4e7f-4dc2-a7f2-bd292271cb87" />

Now that the app is running, we can connect to it in the browser

To view the website, go to localhost:3000/travel
<img width="952" height="745" alt="image" src="https://github.com/user-attachments/assets/d00dc134-4c0c-4122-a05a-d47e41780593" />

to view the SPA, go to localhost:4200

<img width="953" height="578" alt="image" src="https://github.com/user-attachments/assets/63799d1f-9ce6-4150-916e-93f41da45854" />

To log in, you will need to input any name, and the following information

email: jsmith9867@example.com
password: SomeSpecialMagicString!

Upon login, you should see the Trips screen with the Add Trip, Edit Trip, and Delete Trip buttons now available

<img width="930" height="864" alt="image" src="https://github.com/user-attachments/assets/d3a0f481-183b-4787-b7ca-b24ab362f212" />

Feel free to now to explore using all elements of CRUD functionality for trips from the SPA! Remember, all changes will be reflected in the webpage live!
