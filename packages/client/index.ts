import axios, { type AxiosRequestConfig } from "axios";
import { getHealthStatus } from "./endpoints/health";
import { createUser } from "./endpoints/register";
import type { RegisterBody } from "@repo/schemas";

export function createClient(config: AxiosRequestConfig) {
    const http = axios.create(config);
    return {
        getHealthStatus: () => getHealthStatus(http),
        createUser: (body: RegisterBody) => createUser(http, body),
    };
}
