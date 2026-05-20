/* eslint-disable react-refresh/only-export-components */
import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
	component: RootComponent,
});

function RootComponent() {
	return (
		<div className="min-h-screen bg-gray-900 text-gray-50">
			{/* header static component */}
			<header className="flex justify-between p-4 bg-slate-800">
				<h1 className="">TAPASCRIPT | Prod-Ready Architechture</h1>
				<nav className="flex justify-between w-auto">
					<Link className="[&.active]:font-bold mr-8" to="/">
						Home
					</Link>
					<Link
						className="[&.active]:font-bold mr-8"
						to="/components-playground"
					>
						Playground
					</Link>
					<Link className="[&.active]:font-bold mr-8" to="/composition-root">
						Composition
					</Link>
					<Link className="[&.active]:font-bold" to="/about">
						About
					</Link>
				</nav>
			</header>
			{/* body  */}
			<main>
				<Outlet />
			</main>
		</div>
	);
}
