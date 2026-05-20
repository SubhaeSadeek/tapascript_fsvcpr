import { Card } from "../../../components/Card";
import { UserProfile } from "../../profile/components/UserProfile";
export function PlayGround() {
	return (
		<div className="p-8 m-8 flex items-center  gap-4 ">
			<UserProfile
				imageURL={`https://i.ibb.co.com/4gNwrc3R/jail-Anonto.webp`}
				nameOfProfile={"Impossible Jalil"}
				size={"md"}
				role={"Admin"}
				isAdmin={true}
			></UserProfile>
			<UserProfile
				imageURL={`https://i.ibb.co.com/4gNwrc3R/jail-Anonto.webp`}
				nameOfProfile={"Dashing Jalil"}
				size={"md"}
				role={"Senior Developer"}
				isAdmin={false}
			></UserProfile>
			<Card title="System Status">
				<p className="text-gray-700">ALl system operational</p>
				<button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
					Run Diagnostic
				</button>
			</Card>
		</div>
	);
}
