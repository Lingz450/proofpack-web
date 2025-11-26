"use client";

import { useEffect, useState } from "react";

type Widget = {
  id: string;
  label: string;
  node: React.ReactNode;
};

const STORAGE_KEY = "proofpack-widget-order";

export function CustomizableWidgetGrid({ widgets }: { widgets: Widget[] }) {
  const initialOrder = widgets.map((widget) => widget.id);
  const [order, setOrder] = useState<string[]>(initialOrder);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as string[];
      const filtered = parsed.filter((item) =>
        widgets.find((widget) => widget.id === item),
      );
      setOrder([...filtered, ...initialOrder.filter((id) => !filtered.includes(id))]);
    }
  }, [widgets]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  }, [order]);

  const handleDragStart = (id: string) => setDraggingId(id);
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>, targetId: string) => {
    event.preventDefault();
    if (!draggingId || draggingId === targetId) return;
    setOrder((prev) => {
      const newOrder = prev.filter((item) => item !== draggingId);
      const targetIndex = newOrder.indexOf(targetId);
      newOrder.splice(targetIndex, 0, draggingId);
      return newOrder;
    });
  };
  const handleDragEnd = () => setDraggingId(null);

  return (
    <section className="space-y-3 rounded-3xl border border-border/60 bg-card/60 p-6 shadow-2xl shadow-black/30 backdrop-blur-lg">
      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Custom dashboard</p>
        <h2 className="text-xl font-semibold text-foreground">Drag to reorder widgets</h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {order.map((id) => {
          const widget = widgets.find((item) => item.id === id);
          if (!widget) return null;
          return (
            <div
              key={widget.id}
              draggable
              onDragStart={() => handleDragStart(widget.id)}
              onDragOver={(event) => handleDragOver(event, widget.id)}
              onDragEnd={handleDragEnd}
              className={`rounded-2xl border border-border/60 bg-background/60 p-3 transition ${
                draggingId === widget.id ? "opacity-60 ring-2 ring-emerald-500" : "hover:border-border"
              }`}
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {widget.label}
              </p>
              <div>{widget.node}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
