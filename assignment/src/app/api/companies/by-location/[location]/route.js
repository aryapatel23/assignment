// app/api/companies/by-location/[location]/route.js
import clientPromise from '../../../../../lib/dbConnect';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const { location } = params; // e.g., Hyderabad

    const client = await clientPromise;
    const db = client.db("test");
    const coll = db.collection("companies");

    // Case-insensitive location match
    const items = await coll
      .find({ location: { $regex: new RegExp(`^${location}$`, "i") } })
      .toArray();

    return NextResponse.json({ count: items.length, items }, { status: 200 });
  } catch (err) {
    console.error('GET /api/companies/by-location/:location error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
