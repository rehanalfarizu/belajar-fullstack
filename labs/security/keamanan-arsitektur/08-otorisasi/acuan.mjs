export function can(user, action, device) {
  if (!user) return false;
  const isOwner = user.id === device.ownerId;
  switch (action) {
    case "read":
      return user.role === "admin" || user.role === "teknisi" || isOwner;
    case "update":
      return user.role === "admin" || isOwner;
    case "delete":
      return user.role === "admin";
    default:
      return false;
  }
}

export function readDevice(user, id, devices) {
  if (!user) return { status: 401 };
  const device = devices.find((item) => item.id === id);
  if (!device || !can(user, "read", device)) return { status: 404 };
  return { status: 200, device };
}
