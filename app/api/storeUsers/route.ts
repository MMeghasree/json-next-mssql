import { connectDB } from "@/lib/db";
import sql from "mssql";

export async function POST(req: Request) {
  try {
    const users = await req.json();
    const pool = await connectDB();

    for (let user of users) {
      await pool
        .request()
        .input("id", sql.Int, user.id)
        .input("name", sql.VarChar, user.name)
        .input("email", sql.VarChar, user.email)
        .input("city", sql.VarChar, user.address.city)
        .execute("sp_InsertUser");
    }

    return new Response(
      JSON.stringify({ message: "Users stored successfully in MSSQL" }),
      { status: 200 }
    );
  } catch (error: any) {
    console.log("DB ERROR:", error);

    return new Response(
      JSON.stringify({
        message: "Error storing users",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}