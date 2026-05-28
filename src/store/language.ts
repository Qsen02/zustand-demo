import { create } from "zustand";

type State = { language: "en" | "bg" };

type Action = {
	toggleLanguage: (state: State) => void;
};

export const useLanguage = create<State & Action>()((set) => ({
	language: "en",
	toggleLanguage: () =>
		set((state) => ({ language: state.language === "en" ? "bg" : "en" })),
}));
