// Модуль аутентификации
class Auth {
    constructor() {
        this.isLoggedIn = false;
        this.user = null;
    }
    
    login(email, password) {
        if (email && password) {
            this.isLoggedIn = true;
            this.user = { email };
            return true;
        }
        return false;
    }
    
    logout() {
        this.isLoggedIn = false;
        this.user = null;
    }
    
    isAuthenticated() {
        return this.isLoggedIn;
    }
}

export default Auth;