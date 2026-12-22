import axios, { type AxiosResponse } from "axios";

interface IPostData {
  contact_email: string;
}

export async function userGetContacts(): Promise<AxiosResponse> {
  const token = localStorage.getItem("token");
  const userServiceUrl = import.meta.env.VITE_GATEWAY_ORIGIN;

  const res: AxiosResponse = await axios.get(
    `${userServiceUrl}/user/contacts`,
    { headers: { Authorization: `Bearer ${token}` } },
  );

  console.log("✅ Контакти отримано", res.data);

  return res;
}

export async function userPostContacts(postData: IPostData): Promise<void> {
  const token = localStorage.getItem("token");
  const userServiceUrl = import.meta.env.VITE_GATEWAY_ORIGIN;

  const res = await axios.post(`${userServiceUrl}/user/contacts`, postData, {
    headers: { Authorization: `Bearer ${token}` },
  });

  console.log("✅ Контакт додано", res.data);
}
