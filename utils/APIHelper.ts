
import { APIRequestContext, APIResponse } from '@playwright/test';
import { API_CONFIG } from '../test-data/apiConfig';
import { APILogger } from './APILogger';

export class APIHelper {

    readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    // Common method to execute API requests with logging
    private async executeRequest(
        method: string,
        url: string,
        requestFunction: () => Promise<APIResponse>,
        headers: Record<string, string>,
        data?: object
    ): Promise<APIResponse> {

        const startTime = Date.now();

        APILogger.logRequest(method, url, headers, data);

        try {

            const response = await requestFunction();

            const responseTime = Date.now() - startTime;

            await APILogger.logResponse(response, responseTime);

            return response;

        } catch (error) {
    APILogger.logError(method, url, error);
    throw error;
}
    }

    // GET request
    async get(
        url: string,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        const mergedHeaders = {
            ...API_CONFIG.headers,
            ...headers
        };

        return await this.executeRequest(
            'GET',
            url,
            () => this.request.get(url, {
                timeout: API_CONFIG.timeout,
                headers: mergedHeaders
            }),
            mergedHeaders
        );
    }

    // POST request
    async post(
        url: string,
        data: object,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        const mergedHeaders = {
            ...API_CONFIG.headers,
            ...headers
        };

        return await this.executeRequest(
            'POST',
            url,
            () => this.request.post(url, {
                data,
                timeout: API_CONFIG.timeout,
                headers: mergedHeaders
            }),
            mergedHeaders,
            data
        );
    }

    // PUT request
    async put(
        url: string,
        data: object,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        const mergedHeaders = {
            ...API_CONFIG.headers,
            ...headers
        };

        return await this.executeRequest(
            'PUT',
            url,
            () => this.request.put(url, {
                data,
                timeout: API_CONFIG.timeout,
                headers: mergedHeaders
            }),
            mergedHeaders,
            data
        );
    }

    // PATCH request
    async patch(
        url: string,
        data: object,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        const mergedHeaders = {
            ...API_CONFIG.headers,
            ...headers
        };

        return await this.executeRequest(
            'PATCH',
            url,
            () => this.request.patch(url, {
                data,
                timeout: API_CONFIG.timeout,
                headers: mergedHeaders
            }),
            mergedHeaders,
            data
        );
    }

    // DELETE request
    async delete(
        url: string,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        const mergedHeaders = {
            ...API_CONFIG.headers,
            ...headers
        };

        return await this.executeRequest(
            'DELETE',
            url,
            () => this.request.delete(url, {
                timeout: API_CONFIG.timeout,
                headers: mergedHeaders
            }),
            mergedHeaders
        );
    }
}
