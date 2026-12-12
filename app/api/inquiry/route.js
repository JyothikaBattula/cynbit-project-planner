import { Pool } from "pg";
import { randomUUID } from "crypto";
import { validate, makePlan } from "../../../lib/scope";

// Without DATABASE_URL the app still runs, but tells the user nothing was stored.
const pool = process.env.DATABASE_URL ? new Pool({ connectionString: process.env.DATABASE_URL, max: 3 }) : null;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ message: "Invalid request." }, { status: 400 });
  // Honeypot: people never see this field, simple bots fill it.
  if (body.website) return Response.json({ message: "Request rejected." }, { status: 400 });

  const errors = validate(body);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  const reference = "CYN-" + randomUUID().slice(0, 8).toUpperCase();
  const plan = makePlan(body);
  try {
    if (pool) {
      await pool.query(`CREATE TABLE IF NOT EXISTS inquiries (
        reference TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL,
        service TEXT NOT NULL, size TEXT NOT NULL, timeline TEXT NOT NULL,
        details TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now())`);
      // Parameterised query, so input is never treated as SQL.
      await pool.query(
        "INSERT INTO inquiries (reference,name,email,service,size,timeline,details) VALUES ($1,$2,$3,$4,$5,$6,$7)",
        [reference, body.name.trim(), body.email.trim(), body.service, body.size, body.timeline, body.details.trim()]
      );
    }
  } catch (err) {
    console.error(err);
    return Response.json({ message: "We could not save your request. Please try again." }, { status: 500 });
  }
  return Response.json({ reference, plan, saved: Boolean(pool) });
}
