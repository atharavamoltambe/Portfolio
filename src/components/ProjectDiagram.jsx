import { useState } from "react";
import GlareHover from "./reactbits/GlareHover";

/**
 * Interactive architecture diagram derived from verified project structure.
 * Wrapped in React Bits GlareHover with a subtle navy/blue-only sheen.
 */
export default function ProjectDiagram({ nodes, horizontal = false }) {
  const [activeId, setActiveId] = useState(nodes[0]?.id ?? null);
  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  return (
    <GlareHover
      glareColor="#7DA8FF"
      glareOpacity={0.1}
      glareAngle={-35}
      glareSize={220}
      transitionDuration={650}
      className="diagram-grid rounded-lg border border-[#1B3760] bg-[#0A1930] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[#9BAEC9]">
          System flow · select a node to inspect
        </span>
      </div>

      <div
        className={
          horizontal
            ? "grid gap-2.5 sm:grid-cols-4"
            : "grid gap-2.5 sm:grid-cols-2"
        }
      >
        {nodes.map((node, index) => {
          const isActive = node.id === activeId;
          const isPlanned = node.role === "Planned";

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              aria-pressed={isActive}
              className={`group flex flex-col items-start rounded-md border px-3.5 py-3 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] ${
                isActive
                  ? "border-[#7DA8FF] bg-[#102442]"
                  : "border-[#1B3760] bg-[#0D1E38] hover:border-[#7DA8FF]/50 hover:bg-[#102442]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#9BAEC9]">
                  0{index + 1}
                </span>
                <span
                  className={`font-mono text-[10px] ${
                    isPlanned
                      ? "text-[#9BAEC9] italic"
                      : isActive
                      ? "text-[#7DA8FF]"
                      : "text-[#9BAEC9]"
                  }`}
                >
                  {node.role}
                </span>
              </div>
              <span className="mt-1.5 text-sm font-medium text-[#EAF0FA]">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-3.5 rounded border border-[#1B3760] bg-[#06101F] px-3.5 py-2.5">
          <p className="font-mono text-[11px] text-[#7DA8FF]">
            {activeNode.label} — {activeNode.role}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#9BAEC9]">
            {activeNode.detail}
          </p>
        </div>
      )}
    </GlareHover>
  );
}
