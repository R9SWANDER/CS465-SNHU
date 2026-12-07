# CS465-SNHU

This enhancement added the following changes:

---------------------------------------------------------------------------------------------------------------------------

Added the ‘role’ field to all existing database entries for ‘users’ 

Refactored all existing functionality for creating users to add ‘role’ 

Role is currently implemented in a way which only admin or user exist, and admins must promote users to admin to create other admins. 

The default role is user 

Role in the user page now dynamically changes to the user’s role 

Changed the edit-role placeholder button to a dynamic button, which allows the user to promote users, or demote admins, when clicked. 

Changed the user page to check for the currently logged in user, and eliminate the ability for them to delete themselves or change their own role 

Added a tag listing the active user in the users page 

Added user/username/role endpoint to enable role updates 

Added functionality to the user controller to facilitate updating a users role 

Added functionality to the user line component to facilitate either demoting an admin or promoting a user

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

To log in, you will need to input the following information:

username: JoeSmith
password: SomeSpecialMagicString!

Upon login, you should see the Trips screen with the Add Trip, Edit Trip, and Delete Trip buttons now available

<img width="930" height="864" alt="image" src="https://github.com/user-attachments/assets/d3a0f481-183b-4787-b7ca-b24ab362f212" />

You should also now be able to view the users screen via clicking 'users' in the navbar

<img width="950" height="431" alt="image" src="https://github.com/user-attachments/assets/f6f85ffe-2773-48ff-b871-2b31bf26c8a2" />

However, in the users screen, the add user button is not visible, this is because the account is not an admin role. Other functions could also be restricted based on this criteria.

To gain access to add new users, login as the admin account:

username: R9SWANDER
password: reece

Upon login and return to the users screen, the add user button will now be visible:

<img width="952" height="403" alt="image" src="https://github.com/user-attachments/assets/0c3d06be-b3ec-497f-a47e-5785d366980a" />


Feel free to now to explore using all elements of CRUD functionality for trips and users from the SPA! Remember, all changes will be reflected in the webpage live!

