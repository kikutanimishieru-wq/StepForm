import { draftSchema } from "./schema/draft.schema";

const STORAGEKEY = "draft";

export const localDraft = () => {
  const values = localStorage.getItem(STORAGEKEY);

  if (!values) return null;

  const parse = draftSchema.parse(JSON.parse(values));

  return parse;
};

export const saveDraft = (step: number, values: RegisterValues) => {
  localStorage.setItem(STORAGEKEY, JSON.stringify({ step, values }));
};

export const deleteDraft = () => {
  localStorage.removeItem(STORAGEKEY)
};
