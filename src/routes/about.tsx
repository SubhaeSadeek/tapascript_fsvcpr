/* eslint-disable react-refresh/only-export-components */

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="text-xl flex flex-col items-center justify-center ">
			<h3 className=" text-4xl font-semibold text-fuchsia-900 mt-20">
				This is about page.
			</h3>
			<p>
				We are learner for Tapascript Full Stack Engineering Using Vibe Code
			</p>
		</div>
	);
}
