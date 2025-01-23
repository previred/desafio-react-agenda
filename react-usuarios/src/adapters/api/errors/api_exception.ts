export class ApiException extends Error {
    status: number;
    details?: unknown;
    show_msg?: boolean;
  
    constructor(message: string, status: number, showMsg?: boolean, details?: unknown) {
        super(message);
        this.name = 'ApiException';
        this.status = status;
        this.details = details;
        this.show_msg = showMsg;
    
        Object.setPrototypeOf(this, ApiException.prototype);
    }
}