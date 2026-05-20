import { Avatar } from "../../../components/Avatar";
import { Badge } from "../../../components/Badge";
interface UserProfileProps {
	imageURL: string;
	nameOfProfile: string;
	size: "sm" | "md" | "lg";
	role: string;
	isAdmin?: boolean;
}
export function UserProfile({
	imageURL,

	nameOfProfile,
	size,
	role,
	isAdmin,
}: UserProfileProps) {
	return (
		<div className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-sm">
			<Avatar
				imageURL={imageURL}
				altText={`${nameOfProfile}'s image`}
				size={size}
			></Avatar>
			<div>
				<h2 className="text-gray-500 text-xl font-light text-center">
					{nameOfProfile}
				</h2>
				<div className="mt-2">
					<Badge role={role} isAdmin={!!isAdmin}></Badge>
				</div>
			</div>
		</div>
	);
}
