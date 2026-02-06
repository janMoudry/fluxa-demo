import { Fluxa } from "@jan.moudry/fluxa";

type FluxaEvents = {
	"button:click": undefined;
};

const fluxaInstance = new Fluxa<FluxaEvents>();
