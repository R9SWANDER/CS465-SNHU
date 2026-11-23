/// Defines the structure of a User object ///


export class User {
    email: string;
    userName: string;
    role: string;

    constructor()
    {
        this.email = '';
        this.userName = '';
        this.role = 'user';
    }
}
