
import { Router } from "express";

export type Item = {
  id: number;
  title: string;
  done: boolean;
};

const items = new Map<number, Item>();
let nextId = 1;

export const itemsRouter = Router();

// GET /items — list all items
itemsRouter.get("/", (_req, res) => {
  res.json([...items.values()]);
});

// GET /items/:id — read one item
itemsRouter.get("/:id", (req, res) => {
  const item = items.get(Number(req.params.id));

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  res.json(item);
});



// POST /items — create a new item
itemsRouter.post("/", (req, res) => {
  const { title } = (req.body ?? {}) as { title?: unknown };

  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "title is required" });
    return;
  }

  const item: Item = {
    id: nextId++,
    title: title.trim(),
    done: false,
  };

  items.set(item.id, item);

  res.status(201).location(`/items/${item.id}`).json(item);
});


// PUT /items/:id — replace the whole item
itemsRouter.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!items.has(id)) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  const { title, done } = (req.body ?? {}) as {
    title?: unknown;
    done?: unknown;
  };

  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof done !== "boolean"
  ) {
    res.status(400).json({
      error: "title (string) and done (boolean) are required",
    });
    return;
  }

  const item: Item = {
    id,
    title: title.trim(),
    done,
  };

  items.set(id, item);
  res.json(item);
});

// PATCH /items/:id — partial update
itemsRouter.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const current = items.get(id);

  if (!current) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  const { title, done } = (req.body ?? {}) as {
    title?: unknown;
    done?: unknown;
  };

  const next: Item = {
    ...current,
    ...(typeof title === "string" && title.trim() !== ""
      ? { title: title.trim() }
      : {}),
    ...(typeof done === "boolean" ? { done } : {}),
  };

  items.set(id, next);
  res.json(next);
});

// DELETE /items/:id — remove an item
itemsRouter.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!items.delete(id)) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  res.status(204).end();
});
