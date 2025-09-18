// app/api/companies/benefit/[benefit]/route.js
import clientPromise from '../../../../../lib/dbConnect';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const { benefit } = params; // e.g., Insurance

    const client = await clientPromise;
    const db = client.db("test");
    const coll = db.collection("companies");

    // Case-insensitive, substring search inside benefits array
    const items = await coll
      .find({
        benefits: { $regex: new RegExp(benefit, "i") }
      })
      .toArray();

    return NextResponse.json({ count: items.length, items }, { status: 200 });
  } catch (err) {
    console.error('GET /api/companies/benefit/:benefit error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
