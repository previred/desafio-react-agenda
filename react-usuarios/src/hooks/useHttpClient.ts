// src/hooks/useHttpClient.ts

import React from "react";
import { HttpClientAdapter } from "../adapters/api/http_client_adapter";
import { HttpClientAdapterInterface } from "../interface/adapters/http_client_adapter_interface";

const useHttpClient = () : HttpClientAdapterInterface => {
    const client = React.useMemo(() => new HttpClientAdapter(), []);

    return {
        get: client.get,
        post: client.post,
        put: client.put,
        delete: client.delete,
    };
};

export default useHttpClient;
