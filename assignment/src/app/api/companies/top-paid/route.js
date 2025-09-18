import clientPromise from '../../../../lib/dbConnect';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const limit = Math.min(parseInt(url.searchParams.get('limit') || '5', 10), 50);

    const client = await clientPromise;
    const db = client.db("test");
    const coll = db.collection("companies");

    // Sort by salaryBand.base descending
    const items = await coll
      .find({})
      .sort({ "salaryBand.base": -1 }) // <- key part
      .limit(limit)
      .toArray();

    return NextResponse.json({ count: items.length, items });
  } catch (err) {
    console.error('GET /top-paid error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
