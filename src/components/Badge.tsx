interface Badge {
	role: string;
	isAdmin: boolean;
}

export const Badge = ({ role, isAdmin = false }: Badge) => {
	return (
		<span
			className={`px-3 py-1 text-lg font-semibold uppercase tracking-wider rounded-full ${isAdmin ? "bg-purple-200 text-purple-500 " : "bg-gray-200 text-gray-600"}`}
		>
			{role}
		</span>
	);
};
