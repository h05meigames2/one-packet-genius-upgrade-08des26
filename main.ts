// One Packet, One Genius Upgrade — u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// Writes a single vivid sentence (<=180 chars) naming the one upgrade that
// turns a packet of instant noodles into a restaurant-grade bowl.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Swirl a spoonful of miso butter into the steaming broth until it turns glossy and nutty, coating each noodle in a silky, savoury sheen that tastes like a ramen bar at midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
