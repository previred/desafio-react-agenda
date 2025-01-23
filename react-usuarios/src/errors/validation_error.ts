export class ValidationError extends Error {
    errors?: Array<string>;
  
    constructor(message: string, errors?: Array<string>) {
        super(message);
        this.name = 'ValidationError';
        this.errors = errors;
    
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
}