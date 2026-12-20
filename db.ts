import { Dexie, type Table } from "dexie";
export const workshops = [
  "AI & Machine Learning",
  "Full Stack Development",
  "Cybersecurity",
  "Cloud Computing",
];
export const departments = [
  "IT",
  "CSE",
  "ECE",
  "EEE",
  "Mechanical",
  "Civil",
  "AI & DS",
  "Other",
];
export const capacity = 125;
export type Details = {
  name: string;
  reg: string;
  dept: string;
  year: string;
  w: number;
};
export type Student = Details & {
  code: string;
  created: number;
  entered: number;
  offline?: boolean;
};
export type Operation = {
  id: string;
  desk: string;
  kind: "issue" | "entry";
  pass: string;
  workshop: number;
  stamp: number;
  offline: boolean;
};
type Info = {
  key: "desk";
  desk: string;
  failures: number;
  last: number;
  error: string;
};
export type Result = {
  kind:
    | "ok"
    | "duplicate"
    | "wrong"
    | "invalid"
    | "missing"
    | "storage"
    | "camera"
    | "image";
  student?: Student;
};
export function connect(name = "gateflow-26") {
  const db = new Dexie(name) as Dexie & {
    students: Table<Student, string>;
    pending: Table<Operation, string>;
    meta: Table<Info, string>;
    history: Table<Operation, string>;
  };
  db.version(1).stores({
    students: "code,&reg,w,entered,created",
    pending: "id,stamp",
    meta: "key",
    history: "id,stamp",
  });
  return db;
}
export const db = connect();
const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
function randomCode() {
  const s = Array.from(
    crypto.getRandomValues(new Uint8Array(10)),
    (v) => alphabet[v % 32],
  ).join("");
  return "GF-" + s.slice(0, 5) + "-" + s.slice(5);
}
export function cleanCode(input: string) {
  const short = input
    .toUpperCase()
    .replace(/[\s-]+/g, "")
    .replace(/^GF(?=.{10}$)/, "");
  return /^([A-Z2-9]{10})$/.test(short)
    ? "GF-" + short.slice(0, 5) + "-" + short.slice(5)
    : "";
}
function demo() {
  const first =
    "Ajith Suriya Karthik Divya Priya Arun Keerthana Senthil Harini Naveen Nithya Aishwarya Vignesh Dinesh Meena Kavya Arjun Kavin Madhan Ananya Deepa Siddharth Shalini Gokul Revathi Akash Nandhini Aravind Lakshmi Kiran Ramesh Swetha Rohit Janani Ramya Sanjay Hari Siva Pavithra Riya".split(
      " ",
    );
  const last = "Kumar Prakash Raj Selvam Mani Sundaram Ganesan Raman".split(
    " ",
  );
  const rows: Student[] = [];
  const now = Date.now();
  let n = 0;
  const sizes = [102, 86, 74, 58],
    counts = [78, 56, 46, 34];
  for (let i = 0; i < 102; i++)
    for (let w = 0; w < 4; w++) {
      if (i >= sizes[w]) continue;
      const name = first[n % 40] + " " + last[(n + Math.floor(n / 40)) % 8];
      const entered =
        i > 0 && i <= counts[w] ? now - ((i - 1) * 4 + w + 1) * 42000 : 0;
      rows.push({
        name,
        reg: "TF26" + String(1001 + n),
        code: randomCode(),
        w,
        dept: departments[n % 7],
        year: String((n % 4) + 1),
        created: now - 86400000 - n * 60000,
        entered,
      });
      n++;
    }
  return rows;
}
export async function init(reset = false, d = db) {
  return d.transaction(
    "rw",
    d.students,
    d.meta,
    d.pending,
    d.history,
    async () => {
      if (!reset && (await d.meta.get("desk"))) return;
      const rows = demo();
      await d.students.clear();
      await d.history.clear();
      await d.pending.clear();
      await d.students.bulkAdd(rows);
      await d.meta.put({
        key: "desk",
        desk: crypto.randomUUID(),
        last: 0,
        failures: 0,
        error: "",
      });
    },
  );
}
async function record(
  s: Student,
  kind: Operation["kind"],
  offline: boolean,
  d: typeof db,
) {
  const info = await d.meta.get("desk");
  if (!info) throw Error("Desk is unavailable");
  const op: Operation = {
    id: crypto.randomUUID(),
    desk: info.desk,
    pass: s.code,
    kind,
    workshop: s.w,
    stamp: kind === "issue" ? s.created : s.entered,
    offline,
  };
  await d.history.add(op);
  await d.pending.add(op);
}
export async function issue(data: Details, offline: boolean, d = db) {
  const reg = data.reg.toUpperCase().replace(/\s/g, ""),
    name = data.name.trim().replace(/\s+/g, " ");
  if (!/^[\p{L}][\p{L}\p{M} .’'\-]{1,69}$/u.test(name))
    throw Error("Enter a valid student name (2–70 characters).");
  if (!/^[A-Z0-9][A-Z0-9-]{2,29}$/.test(reg))
    throw Error(
      "Use 3–30 letters, numbers or hyphens for the register number.",
    );
  if (
    !departments.includes(data.dept) ||
    !["1", "2", "3", "4"].includes(data.year) ||
    !Number.isInteger(data.w) ||
    !workshops[data.w]
  )
    throw Error("Select department, year and workshop.");
  return d.transaction(
    "rw",
    d.students,
    d.pending,
    d.history,
    d.meta,
    async () => {
      if (await d.students.where("reg").equals(reg).count())
        throw Error("Already registered. Find the existing pass in Attendees.");
      if ((await d.students.where("w").equals(data.w).count()) >= capacity)
        throw Error("Workshop full. Choose another workshop.");
      const s = {
        ...data,
        name,
        reg,
        code: randomCode(),
        created: Date.now(),
        entered: 0,
      };
      await d.students.add(s);
      await record(s, "issue", offline, d);
      return s;
    },
  );
}
export async function verify(
  input: string,
  w: number,
  offline: boolean,
  d = db,
): Promise<Result> {
  return d.transaction(
    "rw",
    d.students,
    d.pending,
    d.history,
    d.meta,
    async () => {
      const code = cleanCode(input);
      if (!code) return { kind: "invalid" };
      const student = await d.students.get(code);
      if (!student) return { kind: offline ? "missing" : "invalid" };
      if (student.w !== w) return { kind: "wrong", student };
      if (student.entered) return { kind: "duplicate", student };
      student.entered = Date.now();
      student.offline = offline;
      await d.students.put(student);
      await record(student, "entry", offline, d);
      return { kind: "ok", student };
    },
  );
}
export async function flush(d = db, send: typeof fetch = fetch) {
  const info = await d.meta.get("desk");
  if (!info) return;
  for (const item of await d.pending.orderBy("stamp").toArray()) {
    if (item.desk !== info.desk) return;
    try {
      const res = await send("/api/receipts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok || (await res.json()).ack !== item.id)
        throw Error("Unconfirmed");
      await d.transaction("rw", d.pending, d.meta, async () => {
        if ((await d.meta.get("desk"))?.desk !== info.desk) return;
        await d.pending.delete(item.id);
        await d.meta.update("desk", { last: Date.now(), error: "" });
      });
    } catch {
      await d.transaction("rw", d.meta, async () => {
        const current = await d.meta.get("desk");
        if (current?.desk === info.desk)
          await d.meta.update("desk", {
            failures: current.failures + 1,
            error:
              "Server did not confirm delivery. Records remain on this device.",
          });
      });
      return;
    }
  }
}
