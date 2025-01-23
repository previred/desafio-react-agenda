export interface HttpClientAdapterInterface {
    get<T>(url: string, params?: Record<string, unknown>, signal?: AbortSignal): Promise<HttpClientAdapterResponseInterface<T>>;
    post<T>(url: string, data?: unknown): Promise<HttpClientAdapterResponseInterface<T>>;
    put<T>(url: string, data?: unknown): Promise<HttpClientAdapterResponseInterface<T>>;
    delete<T>(url: string): Promise<HttpClientAdapterResponseInterface<T>>;
}

export interface HttpClientAdapterResponseInterface<T> {
    data: T;
    headers: {
        [headerName: string]: unknown;
    }
}