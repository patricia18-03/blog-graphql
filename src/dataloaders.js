import DataLoader from "dataloader";
import { users } from "./data/index.js";

export function createUserLoader() {
  return new DataLoader(async (userIds) => {
    console.log("🔍 DataLoader batch user IDs:", userIds);
    return userIds.map(id => users.find(u => u.id === id) || null);
  });
}