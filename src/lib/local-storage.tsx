import { draftSchema } from "./schema/draft.schema";

const STORAGEKEY = "draft";

export const localDraft = () => {
  const values = localStorage.getItem(STORAGEKEY);
  if (values === null) return null;

  try {
    const result = draftSchema.safeParse(JSON.parse(values));

    if (result.success) {
      return result.data;
    }
  } catch {
   
  }

  deleteDraft();
  return null;
};

export const saveDraft = (step: number, values: RegisterValues) => {
  localStorage.setItem(STORAGEKEY, JSON.stringify({ step, values }));
};

export const deleteDraft = () => {
  localStorage.removeItem(STORAGEKEY)
};
