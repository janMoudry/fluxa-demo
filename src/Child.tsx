import { useEffect, useState } from "react";
import { FluxaCore } from "./Fluxa-core";

const Child = () => {
	const [clickPosition, setClickPosition] = useState<{
		x: number;
		y: number;
	} | null>(null);

	useEffect(() => {
		const off = FluxaCore.on("ui:click", (pos) => {
			setClickPosition(pos);
		});
		return () => {
			off();
		};
	}, []);

	return (
		<div
			style={{
				padding: "20px",
				textAlign: "center",
				width: "100vw",
				height: "100vh",
			}}
			onMouseDown={(e) => {
				// Emit click position to parent when clicked inside the child iframe
				FluxaCore.emit("ui:click", { x: e.clientX, y: e.clientY });
			}}
		>
			<h2>Child Iframe</h2>
			<p>
				This is a child iframe. Click anywhere in the parent page to see
				the click position.
			</p>
			{clickPosition && (
				<div style={{ marginTop: "20px" }}>
					<p>
						Last click position: ({clickPosition.x},{" "}
						{clickPosition.y})
					</p>
				</div>
			)}
		</div>
	);
};

export default Child;
