import type { AxiosInstance } from "axios";

export async function getHealthStatus(http: AxiosInstance): Promise<{ status: "ok" }> {
    const { data } = await http.get("/health");
    return data;
}
