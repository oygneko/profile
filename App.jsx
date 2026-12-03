import { useState } from "react";
import Scene from "./components/Scene.jsx";
import ProfileUI from "./components/ProfileUI.jsx";

export default function App() {
  const [active, setActive] = useState(null);
  return (
    <main className="app-shell">
      <Scene />
      <div className="scene-vignette" />
      <ProfileUI onOpen={setActive} />
      {active && (
        <div className="modal-layer" role="presentation" onClick={() => setActive(null)}>
          <section className="modal-card" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActive(null)} aria-label="閉じる">×</button>
            <p className="eyebrow">{active.eyebrow}</p>
            <h2>{active.title}</h2>
            <div className="modal-content">{active.content}</div>
          </section>
        </div>
      )}
    </main>
  );
}
