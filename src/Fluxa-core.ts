import { Fluxa } from "@moudrey/fluxa-core";
import { framesPlugin } from "@moudrey/fluxa-frames";

type Events = {
	"ui:click": { x: number; y: number };
};

export const FluxaCore = new Fluxa<Events>({
	context: {
		id: window.parent === window ? "root" : "child",
		name: "Fluxa Core",
	},
	plugins: [
		framesPlugin({
			channel: "fluxa-playground",
			direction: "both",
			targets: "parent",
			maxHops: 10,
		}),
	],
});
