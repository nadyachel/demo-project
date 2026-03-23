// Обработка ошибок
export class ErrorHandler {
    static handle(error) {
        console.error('Произошла ошибка:', error.message);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = 'Что-то пошло не так. Попробуйте позже.';
        document.body.prepend(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 3000);
    }
    
    static log(error) {
        console.log('Логируем ошибку:', error);
    }
}