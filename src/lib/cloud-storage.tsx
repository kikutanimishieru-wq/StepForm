"use server"

import { put } from "@vercel/blob"
import { randomUUID } from "crypto"
import { RegistrationPayload } from "./schema/register.schema";


export const uploadImage = async (file: File) => {
    
    const fileName = randomUUID();
    const result = await put(`upload-images/${fileName}`, file, { access: "private", contentType: file.type })  
    return result.pathname
}

export const savedValue = async (values: RegistrationPayload) => {
    

    const NewData = {
        id: randomUUID(),
        ...values,
        createDate: new Date ().toISOString() 
    }

await put(`users/${NewData.id}`, JSON.stringify(NewData), { access: "private", contentType: "application/json" })  
  
}
