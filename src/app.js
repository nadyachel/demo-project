import Auth from './auth.js';

class App {
    constructor() {
        this.auth = new Auth();
        this.init();
    }
    
    init() {
        console.log('Приложение запущено');
        this.checkAuth();
    }
    
    checkAuth() {
        if (this.auth.isAuthenticated()) {
            this.showDashboard();
        } else {
            this.showLoginForm();
        }
    }
    
    showDashboard() {
        console.log('Показываем дашборд');
    }
    
    showLoginForm() {
        console.log('Показываем форму входа');
    }
}

new App();