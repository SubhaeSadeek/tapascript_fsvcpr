interface Divider {
	thickness: "light" | "medium" | "fat";
	color: string;
}
export function Divider({ thickness = "light", color }: Divider) {
	const thick = {
		light: "h-0.5",
		medium: "h-1.5",
		fat: "h-2",
	};

	return <hr className={`${color} ${thick[thickness]}`} />;
}
