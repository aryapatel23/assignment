// app/api/companies/by-skill/[skill]/route.js
import clientPromise from '../../../../../lib/dbConnect';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const { skill } = params; // e.g., DSA

    const client = await clientPromise;
    const db = client.db("test");
    const coll = db.collection("companies");

    // Case-insensitive search for skill in hiringCriteria.skills array
    const items = await coll
      .find({ "hiringCriteria.skills": { $regex: new RegExp(`^${skill}$`, "i") } })
      .toArray();

    return NextResponse.json({ count: items.length, items }, { status: 200 });
  } catch (err) {
    console.error('GET /api/companies/by-skill/:skill error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
