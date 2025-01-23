export interface PaginationInterface {
    page?: number;
    limit?: number;
    search?: string;
    order?: 'asc' | 'desc';
    sort?: string;
}