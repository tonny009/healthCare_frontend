"use server";

import { httpClient } from "@/src/lib/axios/httpClients";


export const getDoctors = async () => {
    const doctors = await httpClient.get('/doctors');
    console.log(doctors, "server");
    return doctors;
}