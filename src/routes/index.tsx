/* eslint-disable react-refresh/only-export-components */

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="text-2xl flex flex-col items-center justify-center ">
			<h3 className=" text-4xl font-semibold text-fuchsia-600 mt-20">
				Welcome to Full Stack Engineering
			</h3>
			<p>The boiler point is set. The boundaries are drawn</p>
		</div>
	);
}
