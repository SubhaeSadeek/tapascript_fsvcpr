import { createFileRoute } from "@tanstack/react-router";
import { PlayGround } from "../features/playground/components/Playground";
export const Route = createFileRoute("/components-playground")({
	component: PlayGround,
});
