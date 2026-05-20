import type { ReactNode } from "react";

interface FeatureContainer {
	children: ReactNode;
	title?: string;
}
export function FeatureContainer({ children, title }: FeatureContainer) {
	return (
		<div>
			{title && (
				<div className="bg-gray-300 border-b border-gray-100 px-6 py-4">
					<h3 className="text-lg font-bold text-gray-700">{title}</h3>
				</div>
			)}
			<div className="p-4">{children}</div>
		</div>
	);
}
