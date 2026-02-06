import { useEffect, useState } from "react";
import "./App.css";
import { FluxaCore } from "./Fluxa-core";
import Child from "./Child";

const App = () => {
	const [clickPosition, setClickPosition] = useState<{
		x: number;
		y: number;
	} | null>(null);

	useEffect(() => {
		const offClick = FluxaCore.on("ui:click", (pos) =>
			setClickPosition(pos),
		);

		window.addEventListener("message", (event) => {
			console.log("Received message:", event.data);
		});

		return () => {
			offClick();
		};
	}, []);

	if (window.location.hash === "#child" && window.parent !== window) {
		return <Child />;
	}

	return (
		<div
			className="page"
			onMouseDown={(e) => {
				FluxaCore.emit("ui:click", { x: e.clientX, y: e.clientY });
			}}
			style={{
				height: "100vh",
				width: "100vw",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			{clickPosition && (
				<div style={{ marginTop: "20px" }}>
					<p>
						Last click position: ({clickPosition.x},{" "}
						{clickPosition.y})
					</p>
				</div>
			)}
			<div>
				<iframe
					title="Fluxa Playground"
					src="#child"
					width="600"
					height="400"
					style={{ border: "1px solid #ccc" }}
				/>
			</div>
		</div>
	);
};

export default App;
