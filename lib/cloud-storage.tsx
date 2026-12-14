"use server";

import { RegistrationPayLoad } from "@/app/_constant/hall";
import { put } from "@vercel/blob"
import { randomUUID } from "node:crypto";


export const saveValue = async (values: RegistrationPayLoad) => {
    const newData = {
        id: randomUUID(),
        ...values,
        createdAt: new Date().toISOString()

    }
    

    await put(`users/${newData.id}.json`, JSON.stringify(newData) , {access: "private", contentType: "application/json"})

}