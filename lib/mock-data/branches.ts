import type { Branch } from "@/types/branch";

/**
 * Stand-in for `SELECT * FROM branches` (Step 2 will replace this with a real query).
 * Only 6 of the real 35 branches are represented here — enough to exercise the
 * nearest-branch logic without hand-typing 35 rows.
 */
export const BRANCHES: Branch[] = [
  {
    id: "br-f10",
    name: "F-10 Markaz",
    nameUr: "ایف ٹین مرکز",
    address: "F-10 Markaz, Islamabad",
    addressUr: "ایف ٹین مرکز، اسلام آباد",
    lat: 33.6989,
    lng: 73.0113,
    isActive: true,
  },
  {
    id: "br-blue-area",
    name: "Blue Area",
    nameUr: "بلیو ایریا",
    address: "Jinnah Avenue, Blue Area, Islamabad",
    addressUr: "جناح ایونیو، بلیو ایریا، اسلام آباد",
    lat: 33.7092,
    lng: 73.0577,
    isActive: true,
  },
  {
    id: "br-g9",
    name: "G-9 Markaz",
    nameUr: "جی نائن مرکز",
    address: "G-9 Markaz, Islamabad",
    addressUr: "جی نائن مرکز، اسلام آباد",
    lat: 33.6938,
    lng: 73.0361,
    isActive: true,
  },
  {
    id: "br-bahria4",
    name: "Bahria Town Phase 4",
    nameUr: "بحریہ ٹاؤن فیز 4",
    address: "Bahria Town Phase 4, Rawalpindi",
    addressUr: "بحریہ ٹاؤن فیز 4، راولپنڈی",
    lat: 33.5459,
    lng: 73.1266,
    isActive: true,
  },
  {
    id: "br-saddar",
    name: "Saddar",
    nameUr: "صدر",
    address: "The Mall, Saddar, Rawalpindi",
    addressUr: "دی مال، صدر، راولپنڈی",
    lat: 33.5983,
    lng: 73.0453,
    isActive: true,
  },
  {
    id: "br-dha2",
    name: "DHA Phase 2",
    nameUr: "ڈی ایچ اے فیز 2",
    address: "DHA Phase 2, Islamabad",
    addressUr: "ڈی ایچ اے فیز 2، اسلام آباد",
    lat: 33.5186,
    lng: 73.1002,
    isActive: true,
  },
];
