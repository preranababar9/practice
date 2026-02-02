import { create } from "zustand";

interface FormData {
  message: string;
}

interface FormState {
  formData: FormData;
  setMessage: (message: string) => void;
  clearMessage: () => void;
}

export const useMessageStore = create<FormState>((set) => ({
  formData: {
    message: "",
  },
  setMessage: (message) =>
    set((state) => ({
      formData: { ...state.formData, message },
    })),
  clearMessage: () =>
    set((state) => ({
      formData: { ...state.formData, message: "" },
    })),
}));
