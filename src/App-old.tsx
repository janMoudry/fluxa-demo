import { useEffect, useMemo, useRef, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Fluxa } from "@jan.moudry/fluxa";
import "./App.css";

type MemoryEvents = {
	"memory:increment": { amount: number };
};

type TabEvents = {
	"tab:text": { value: string; updatedAt: number };
};

type FrameEvents = {
	"frame:ping": { count: number };
	"frame:note": { text: string };
};

const SiteNav = ({ showAnchors }: { showAnchors?: boolean }) => {
	return (
		<nav className="nav">
			<Link className="brand" to="/">
				<span className="brand-mark">fx</span>
				<span className="brand-name">Fluxa</span>
			</Link>
			<div className="nav-links">
				{showAnchors ? (
					<>
						<a href="#features">Features</a>
						<a href="#propagation">Propagation</a>
						<a href="#examples">Examples</a>
						<a href="#cta">Get Started</a>
						<Link to="/demo">Demo</Link>
					</>
				) : (
					<>
						<Link to="/">Home</Link>
						<Link to="/demo">Demo</Link>
					</>
				)}
			</div>
		</nav>
	);
};

const HomePage = () => {
	return (
		<div className="page">
			<header className="hero" id="top">
				<SiteNav showAnchors />

				<div className="hero-grid">
					<div className="hero-copy">
						<div className="pill">
							Type-safe event bus for web apps
						</div>
						<h1>
							A lightweight layer for communication across
							windows, iframes, and contexts.
						</h1>
						<p>
							Fluxa is a minimalist, type-safe event bus. It
							propagates signals in memory, across tabs, and
							between frames. Built for widgets, micro-frontends,
							and SDKs.
						</p>
						<div className="hero-actions">
							<a className="btn primary" href="#cta">
								Start with Fluxa
							</a>
							<Link className="btn ghost" to="/demo">
								View demos
							</Link>
						</div>
						<div className="install">
							<span>Install</span>
							<code>npm install @jan.moudry/fluxa</code>
						</div>
					</div>
					<div className="hero-panel">
						<div className="mesh">
							<div className="mesh-orb orb-a" />
							<div className="mesh-orb orb-b" />
							<div className="mesh-orb orb-c" />
							<div className="mesh-lines" />
							<div className="mesh-card">
								<div className="mesh-label">Event routing</div>
								<p>Memory • Tab • Frame</p>
								<span>~10 KB, 0 deps</span>
							</div>
						</div>
						<div className="stat-grid">
							<div className="stat">
								<span>3</span>
								<p>transports</p>
							</div>
							<div className="stat">
								<span>0</span>
								<p>dependencies</p>
							</div>
							<div className="stat">
								<span>Type</span>
								<p>safe API</p>
							</div>
						</div>
					</div>
				</div>
			</header>

			<section className="section features" id="features">
				<div className="section-head">
					<span>Why Fluxa</span>
					<h2>Events instead of global state.</h2>
					<p>
						Stay out of heavyweight state layers. Fluxa focuses on
						signal propagation and adds debug logs, deduplication,
						and replay history.
					</p>
				</div>
				<div className="feature-grid">
					<article className="feature-card">
						<h3>Type safety</h3>
						<p>
							A generic event map keeps payloads correct without
							manual typing.
						</p>
					</article>
					<article className="feature-card">
						<h3>Propagation across contexts</h3>
						<p>
							Memory, BroadcastChannel, and postMessage. One API
							surface for every scenario.
						</p>
					</article>
					<article className="feature-card">
						<h3>Debug, replay, dedupe</h3>
						<p>
							Built-in event log, replay buffer, and protection
							against loops.
						</p>
					</article>
				</div>
			</section>

			<section className="section propagation" id="propagation">
				<div className="section-head">
					<span>Propagation</span>
					<h2>One bus, multiple channels.</h2>
					<p>
						Enable only what you need. Fluxa works in Node/SSR, and
						the browser adds tabs and frames.
					</p>
				</div>
				<div className="prop-grid">
					<div className="prop-card">
						<h3>Memory</h3>
						<p>Local transport for a single JS context.</p>
						<ul>
							<li>works in Node too</li>
							<li>great for internal widgets</li>
						</ul>
					</div>
					<div className="prop-card">
						<h3>Tab</h3>
						<p>BroadcastChannel to share events across windows.</p>
						<ul>
							<li>single channel line</li>
							<li>instant sync</li>
						</ul>
					</div>
					<div className="prop-card">
						<h3>Frame</h3>
						<p>postMessage between iframe and parent.</p>
						<ul>
							<li>origin allowlist</li>
							<li>manual peer registration</li>
						</ul>
					</div>
				</div>
			</section>

			<section className="section code" id="examples">
				<div className="section-head">
					<span>Quick start</span>
					<h2>An API that reads like documentation.</h2>
					<p>Set it up fast and emit events in every direction.</p>
				</div>
				<div className="code-grid">
					<pre className="code-block">
						<code>{`import { Fluxa } from '@jan.moudry/fluxa';

type Events = {
  'counter:increment': { amount: number };
  'user:login': { id: string };
};

const bus = new Fluxa<Events>({
  debug: true,
  propagation: { memory: true, tab: true },
});

bus.on('counter:increment', (payload, meta) => {
  console.log('Increment', payload.amount, meta);
});

bus.emit('counter:increment', { amount: 1 });`}</code>
					</pre>
					<div className="code-aside">
						<div className="aside-card">
							<h3>Metadata filters</h3>
							<p>
								Add a metadata filter and listen only to
								relevant events.
							</p>
							<code>bus.on(event, handler, filter)</code>
						</div>
						<div className="aside-card">
							<h3>Scoped names</h3>
							<p>
								scope('ui') prefixes events at runtime without
								magic.
							</p>
							<code>bus.scope('ui')</code>
						</div>
						<div className="aside-card">
							<h3>Replay history</h3>
							<p>Rehydrate recent events on hot reloads.</p>
							<code>bus.replayHistory()</code>
						</div>
					</div>
				</div>
			</section>

			<section className="section usecases">
				<div className="section-head">
					<span>Use cases</span>
					<h2>Ideal for embedded scenarios.</h2>
					<p>
						Fluxa fills the gap between a simple event bus and
						heavyweight state management.
					</p>
				</div>
				<div className="usecase-grid">
					<div className="usecase-card">
						<h3>Widget & host</h3>
						<p>
							Iframe communication without manual postMessage
							plumbing.
						</p>
					</div>
					<div className="usecase-card">
						<h3>Micro-frontends</h3>
						<p>
							Coordination via BroadcastChannel without shared
							state.
						</p>
					</div>
					<div className="usecase-card">
						<h3>SDK & embed</h3>
						<p>Signals across third parties with deduplication.</p>
					</div>
					<div className="usecase-card highlight">
						<h3>Debug & log</h3>
						<p>Full event audit with direction logs.</p>
					</div>
				</div>
			</section>

			<section className="cta" id="cta">
				<div className="cta-card">
					<div>
						<h2>Ready to use Fluxa?</h2>
						<p>
							Install the package and get a typed event bus for
							your whole app in minutes.
						</p>
					</div>
					<div className="cta-actions">
						<a className="btn primary" href="#top">
							Get started now
						</a>
						<Link className="btn ghost" to="/demo">
							View demo
						</Link>
					</div>
				</div>
				<footer className="footer">
					<span>Fluxa • MIT © Jan Moudry</span>
					<div className="footer-links">
						<a href="#features">Features</a>
						<a href="#propagation">Propagation</a>
						<a href="#examples">Quick start</a>
					</div>
				</footer>
			</section>
		</div>
	);
};

const DemoPage = () => {
	const memoryBus = useMemo(
		() => new Fluxa<MemoryEvents>({ propagation: { memory: true } }),
		[],
	);
	const tabBus = useMemo(
		() =>
			new Fluxa<TabEvents>({
				propagation: { memory: true, tab: true },
				tab: { channel: "fluxa-demo" },
				history: { enabled: true, limit: 40 },
			}),
		[],
	);

	const [memoryCount, setMemoryCount] = useState(0);
	const [tabText, setTabText] = useState("");
	const [tabStamp, setTabStamp] = useState<string | null>(null);

	useEffect(() => {
		const off = memoryBus.on("memory:increment", (payload) => {
			setMemoryCount((prev) => prev + payload.amount);
		});

		return () => {
			off();
		};
	}, [memoryBus]);

	useEffect(() => {
		const off = tabBus.on("tab:text", (payload) => {
			setTabText(payload.value);
			setTabStamp(new Date(payload.updatedAt).toLocaleTimeString());
		});

		tabBus.replayHistory((event, data) => {
			if (event === "tab:text") {
				setTabText(data.payload.value);
				setTabStamp(
					new Date(data.payload.updatedAt).toLocaleTimeString(),
				);
			}
		});

		return () => {
			off();
		};
	}, [tabBus]);

	const handleMemoryClick = () => {
		memoryBus.emit("memory:increment", { amount: 1 });
	};

	const handleTabChange = (value: string) => {
		tabBus.emit("tab:text", { value, updatedAt: Date.now() });
	};

	return (
		<div className="page demo-page">
			<header className="demo-hero">
				<SiteNav />
				<div className="demo-hero-content">
					<div>
						<span className="pill">Live scenarios</span>
						<h1>Fluxa demos in one place.</h1>
						<p>
							Try the three transports below. Open a new tab to
							verify the tab sync, or interact with the iframe to
							see frame messaging.
						</p>
					</div>
					<div className="demo-stats">
						<div>
							<strong>Memory</strong>
							<span>instant local state</span>
						</div>
						<div>
							<strong>Tab</strong>
							<span>BroadcastChannel sync</span>
						</div>
						<div>
							<strong>Frame</strong>
							<span>postMessage bridge</span>
						</div>
					</div>
				</div>
			</header>

			<section className="section demo-section">
				<div className="demo-grid">
					<article className="demo-card">
						<div className="demo-card-head">
							<h3>1. In-memory counter</h3>
							<p>
								Local event bus updates a counter within this
								page.
							</p>
						</div>
						<div className="demo-card-body">
							<div className="counter">
								<span>{memoryCount}</span>
								<p>Clicks received</p>
							</div>
							<button
								className="btn primary"
								onClick={handleMemoryClick}
							>
								Emit increment event
							</button>
						</div>
					</article>

					<article className="demo-card">
						<div className="demo-card-head">
							<h3>2. Cross-tab sync</h3>
							<p>
								Share text across tabs with emit +
								replayHistory.
							</p>
						</div>
						<div className="demo-card-body">
							<label className="input-label" htmlFor="tab-text">
								Type something and open a new tab
							</label>
							<input
								id="tab-text"
								className="input"
								value={tabText}
								onChange={(event) =>
									handleTabChange(event.target.value)
								}
								placeholder="This text will sync across tabs"
							/>
							<div className="note">
								<span>Last update</span>
								<strong>
									{tabStamp ?? "Waiting for input"}
								</strong>
							</div>
						</div>
					</article>
				</div>
			</section>

			<FrameDemo />

			<section className="section demo-section">
				<div className="demo-footer">
					<h2>Want to explore further?</h2>
					<p>Check the docs or wire Fluxa into your own widgets.</p>
					<Link className="btn ghost" to="/">
						Back to landing
					</Link>
				</div>
			</section>
		</div>
	);
};

const FrameDemo = () => {
	const origin = typeof window === "undefined" ? "" : window.location.origin;
	const iframeRef = useRef<HTMLIFrameElement | null>(null);
	const frameBus = useMemo(
		() =>
			new Fluxa<FrameEvents>({
				propagation: { frame: true },
				frame: {
					channel: "fluxa-demo",
					allowedOrigins: origin ? [origin] : undefined,
				},
			}),
		[origin],
	);

	const [childCount, setChildCount] = useState(0);
	const [note, setNote] = useState("Hello from the parent app!");

	useEffect(() => {
		const off = frameBus.on("frame:ping", (payload) => {
			setChildCount(payload.count);
		});

		return () => {
			off();
		};
	}, [frameBus]);

	useEffect(() => {
		const iframe = iframeRef.current;
		if (!iframe) {
			return undefined;
		}

		const register = () => {
			if (!iframe.contentWindow || !origin) {
				return;
			}

			frameBus.registerFramePeer(
				"demo-child",
				iframe.contentWindow,
				origin,
			);

			console.log("Registered frame peer for demo-child");
		};

		iframe.addEventListener("load", register);
		register();

		return () => {
			iframe.removeEventListener("load", register);
			frameBus.unregisterFramePeer("demo-child");
		};
	}, [frameBus, origin]);

	useEffect(() => {
		frameBus.emit("frame:note", { text: note });
	}, [frameBus, note]);

	window.addEventListener("message", (event) => {
		console.log("Parent received message:", event.data, typeof event.data);
	});

	return (
		<section className="section demo-section frame-demo">
			<div className="demo-card frame-card">
				<div className="demo-card-head">
					<h3>3. Iframe communication</h3>
					<p>
						The nested app emits events to the parent, and the
						parent can send notes back.
					</p>
				</div>
				<div className="frame-demo-grid">
					<div className="frame-parent">
						<label className="input-label" htmlFor="frame-note">
							Parent note sent to iframe
						</label>
						<textarea
							id="frame-note"
							className="input textarea"
							rows={4}
							value={note}
							onChange={(event) => setNote(event.target.value)}
						/>
						<div className="note">
							<span>Last ping count</span>
							<strong>{childCount}</strong>
						</div>
					</div>
					<iframe
						ref={iframeRef}
						className="frame"
						title="Fluxa iframe demo"
						src="/frame-child"
					/>
				</div>
			</div>
		</section>
	);
};

const FrameChildPage = () => {
	const origin = typeof window === "undefined" ? "" : window.location.origin;
	const frameBus = useMemo(
		() =>
			new Fluxa<FrameEvents>({
				propagation: { frame: true },
				frame: {
					channel: "fluxa-demo",
					allowedOrigins: origin ? [origin] : undefined,
				},
			}),
		[origin],
	);

	const [localCount, setLocalCount] = useState(0);
	const [parentNote, setParentNote] = useState("Waiting for the parent...");

	useEffect(() => {
		if (typeof window !== "undefined" && origin) {
			frameBus.registerFramePeer("demo-parent", window.parent, origin);

			console.log("Registered frame peer for demo-parent");
		}

		const off = frameBus.on("frame:ping", (payload) => {
			setLocalCount(payload.count);
		});

		const off2 = frameBus.on("frame:note", (payload) => {
			setParentNote(payload.text);
		});

		return () => {
			off();
			off2();
			frameBus.unregisterFramePeer("demo-parent");
		};
	}, [frameBus, origin]);

	const handlePing = () => {
		const next = localCount + 1;
		frameBus.emit("frame:ping", { count: next });
	};

	return (
		<div className="frame-child">
			<div className="frame-child-card">
				<h2>Iframe widget</h2>
				<p>This UI runs inside the iframe and talks to the parent.</p>
				<button className="btn primary" onClick={handlePing}>
					Emit ping to parent
				</button>
				<div className="note">
					<span>Parent says</span>
					<strong>{parentNote || "(no message)"}</strong>
				</div>
				<div className="note">
					<span>Local count</span>
					<strong>{localCount}</strong>
				</div>
			</div>
		</div>
	);
};

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/demo" element={<DemoPage />} />
				<Route path="/frame-child" element={<FrameChildPage />} />
			</Routes>
		</BrowserRouter>
	);
};

export default App;
