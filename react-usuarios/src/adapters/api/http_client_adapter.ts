import { AxiosError, CanceledError } from "axios";
import { HttpClientAdapterInterface, HttpClientAdapterResponseInterface } from "../../interface/adapters/http_client_adapter_interface";
import { ApiException } from "./errors/api_exception";
import axiosInstance from "./clients/axios_client";

export const HTTP_ERROR_MSG_UNKNOWN = "Error en la solicitud"

export class HttpClientAdapter implements HttpClientAdapterInterface {
    async get<T>(url: string, params?: Record<string, unknown>, signal?: AbortSignal): Promise<HttpClientAdapterResponseInterface<T>> {
        try {
            const response = await axiosInstance.get<T>(url, { params, signal });
            const headers = response.headers
            return Promise.resolve({
                data: response.data,
                headers
            });
        } catch (error: unknown) {
            return Promise.reject(manageException(error));
        }
    }
    async post<T>(url: string, data?: unknown): Promise<HttpClientAdapterResponseInterface<T>> {
        try {
            const response = await axiosInstance.post<T>(url, data);
            const headers = response.headers
            return Promise.resolve({
                data: response.data,
                headers
            });
        } catch (error: unknown) {
            return Promise.reject(manageException(error));
        }
    }
    async put<T>(url: string, data?: unknown): Promise<HttpClientAdapterResponseInterface<T>> {
        try {
            const response = await axiosInstance.put<T>(url, data);
            const headers = response.headers
            return Promise.resolve({
                data: response.data,
                headers
            });
        } catch (error: unknown) {
            return Promise.reject(manageException(error));
        }
    }
    async delete<T>(url: string): Promise<HttpClientAdapterResponseInterface<T>> {
        try {
            const response = await axiosInstance.delete<T>(url);
            const headers = response.headers
            return Promise.resolve({
                data: response.data,
                headers
            });
        } catch (error: unknown) {
            return Promise.reject(manageException(error));
        }
    }
}

const manageException = (error: unknown, message_default: string = HTTP_ERROR_MSG_UNKNOWN) => {
    if (error instanceof CanceledError) {
        return new ApiException(
            'Canceled',
            500,
            false
        );
    }
    if (error instanceof AxiosError) {
        return new ApiException(
            error.response?.data?.message || message_default,
            error.response?.status ?? 500,
            true,
            error.response?.data
        );
    }
    if (error instanceof Error) {
        return new ApiException(
            error.message || message_default,
            500,
            true,
        );
    }

    return unknownErrorApiException();
}

const unknownErrorApiException = () => {
    return new ApiException(
        'Error desconocido en la petición',
        500
    )
}