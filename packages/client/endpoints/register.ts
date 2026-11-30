import type { AxiosInstance } from "axios";
import type { RegisterBody } from "@repo/schemas";

export async function createUser(http: AxiosInstance, body: RegisterBody): Promise<{}> {
    const { data } = await http.post("/register", body);
    return data;
}
