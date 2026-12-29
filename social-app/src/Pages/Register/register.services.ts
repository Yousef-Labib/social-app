// export function that calls the API

import axios from "axios";
import type { RegisterResponse, RegisterSchemaType } from "./register.interface";

export async function sendUserRegister(
  data: RegisterSchemaType,
): Promise<RegisterResponse> {
  const res = await axios.post<RegisterResponse>(
    `${import.meta.env.VITE_BASE_URL}/users/signup`,
    data,
  );

  return res.data;
}
