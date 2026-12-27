import {NextResponse} from "next/server";
import {ensureTable} from "@/lib/db";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 try{const {id}=await params;const sql=await ensureTable();const rows=await sql`SELECT id,name,workload,result,created_at FROM scenarios WHERE id=${id} LIMIT 1`;if(!rows.length)return NextResponse.json({error:"Scenario not found"},{status:404});return NextResponse.json(rows[0])}
 catch(e:any){return NextResponse.json({error:e.message},{status:503})}
}