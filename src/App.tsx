import { Activity } from "react";
import { useLanguage } from "./store/language";
import { useTheme } from "./store/theme";

function App() {
	const themeState = useTheme((state) => state.theme);
	const toggleTheme = useTheme((state) => state.toggleTheme);

	const languageState = useLanguage((state) => state.language);
	const toggleLanguage = useLanguage((state) => state.toggleLanguage);

	return (
		<>
			<header className={themeState}>
				<Activity mode={themeState === "dark" ? "visible" : "hidden"}>
					<i
						className="fa-solid fa-moon"
						onClick={() => toggleTheme({ theme: themeState })}
					></i>
				</Activity>
				<Activity mode={themeState === "light" ? "visible" : "hidden"}>
					<i
						className="fa-solid fa-sun"
						onClick={() => toggleTheme({ theme: themeState })}
					></i>
				</Activity>
				<button
					onClick={() => toggleLanguage({ language: languageState })}
					className={themeState}
				>
					{languageState === "en" ? "EN" : "BG"}
				</button>
			</header>
			<main className={themeState}>
				<div className="container">
					<Activity
						mode={languageState === "en" ? "visible" : "hidden"}
					>
						<h1>Zustand Demo</h1>
						<p>Welcome to the Zustand Demo!</p>
						<p>
							This is a simple demo of Zustand state management.
						</p>
					</Activity>
					<Activity
						mode={languageState === "bg" ? "visible" : "hidden"}
					>
						<h1>Зустанд демо</h1>
						<p>Добре дошъл в Зустанд демо!</p>
						<p>
							Това е опростен демонстрационен пример за управление
							на състоянието със Zustand.
						</p>
					</Activity>
				</div>
			</main>
		</>
	);
}

export default App;
