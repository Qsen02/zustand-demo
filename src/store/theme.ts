import { create } from "zustand";

type State = { theme: "light" | "dark" };

type Action = {
	toggleTheme: (state: State) => void;
};

export const useTheme = create<State & Action>()((set) => ({
	theme: "light",
	toggleTheme: () =>
		set((state) => ({
			theme: state.theme === "light" ? "dark" : "light",
		})),
}));
