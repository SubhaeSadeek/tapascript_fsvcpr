import { Divider } from "../../../components/Divider";
import { FeatureContainer } from "../../../components/FeatureContainer";
import { Tag } from "../../../components/Tag";
export function Composition() {
	return (
		<div className=" w-3/4 mx-auto flex flex-col justify-center text-center mt-8">
			<FeatureContainer title="Our Awsome Features">
				<p className=" text-lg font-semibold text-purple-500 p-4 mb-4">
					This is where the ReactNode type reside. we used a p tag as children
					here.
				</p>
				<small className="text-center pb-4">
					Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet,
					voluptas ex? Nam eligendi, facere distinctio natus autem excepturi
					perspiciatis delectus animi tempore obcaecati deserunt libero tenetur
					ipsam placeat similique culpa sed quos. Reiciendis debitis vel maxime
					illum dolor veritatis animi, odit eum quidem ut, labore a consequuntur
					aliquam perspiciatis repellat.
				</small>
				{/* <Divider thickness={"light"} color={"bg-red-400 border-none"}></Divider> */}
				<Divider
					thickness={"medium"}
					color={"bg-red-800 border-none"}
				></Divider>
				<div className="flex sm:flex-2 justify-around overflow-hidden my-4">
					<Tag bgColor={"bg-red-500"} label={"awsome"}></Tag>
					<Tag bgColor={"bg-green-600"} label={"Great"}></Tag>
					<Tag bgColor={"bg-green-600"} label={"Great"}></Tag>
					<Tag bgColor={"bg-purple-500"} label={"Smashing"}></Tag>
					<Tag bgColor={"bg-purple-500"} label={"Smashing"}></Tag>
				</div>
			</FeatureContainer>
		</div>
	);
}
