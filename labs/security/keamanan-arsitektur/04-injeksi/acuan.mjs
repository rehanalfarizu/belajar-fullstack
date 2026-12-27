export function findByRoom(db, room) {
  return db.prepare("SELECT room, celsius FROM readings WHERE room = ?").all(room);
}

const sortable = new Map([["celsius", "celsius"], ["at", "at"]]);

export function listSorted(db, column) {
  const safeColumn = sortable.get(column);
  if (!safeColumn) throw new Error("SORT_INVALID");
  return db.prepare(`SELECT room, celsius FROM readings ORDER BY ${safeColumn}`).all();
}
