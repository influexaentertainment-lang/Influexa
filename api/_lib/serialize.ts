// Reshapes a Drizzle row (`id` + `createdAt`) into the `_id` / `_creationTime`
// document shape the frontend still expects from its Convex-era code, so
// components that read `row._id` / `row._creationTime` didn't need to change.
export function toDoc<T extends { id: string; createdAt: Date }>(
  row: T,
): Omit<T, "id" | "createdAt"> & { _id: string; _creationTime: number } {
  const { id, createdAt, ...rest } = row;
  return { _id: id, _creationTime: createdAt.getTime(), ...(rest as Omit<T, "id" | "createdAt">) };
}
