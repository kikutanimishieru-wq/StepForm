import { draftSchema } from "./schema/draft.schema"

const STORAGEKEY= "draft"

export const localDraft= ()=>{
    const values= localStorage.getItem(STORAGEKEY)

    if(!values) return null
    
    
    

    const parse = draftSchema.safeParse(JSON.parse(values))
    
    return parse;

}

export const saveDraft= (step: number, value: RegisterValues)=>{
    localStorage.setItem(STORAGEKEY, JSON.stringify({step, value}))
}

export const deleteDraft= ()=>{}