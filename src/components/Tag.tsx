interface Tag {
	bgColor: string;
	label: string;
}
export function Tag({ bgColor, label }: Tag) {
	return (
		<div className={`${bgColor} rounded-lg px-4 py-2y`}>
			<h3 className="text-sm font-semibold text-gray-800 ppercase tracking-wider rounded-full">
				{label}
			</h3>
		</div>
	);
}
