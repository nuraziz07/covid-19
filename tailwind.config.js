import tailwindcssAnimate from "tailwindcss-animate";

export default {
	darkMode: "class",
	content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
	prefix: "",
	theme: {
		screens: {
			xs: { max: "430px", min: "130px" },
			sm: { max: "640px", min: "430px" },
			md: { max: "768px", min: "640px" },
			lg: { max: "1024px", min: "768px" },
			xl: { max: "1280px", min: "1024px" },
		},
		container: {
			center: true,
			padding: "1rem",
		},
		extend: {},
	},
	plugins: [tailwindcssAnimate],
};