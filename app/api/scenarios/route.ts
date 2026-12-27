import {NextResponse} from "next/server";
import {randomUUID} from "node:crypto";
import {estimate,validateWorkload} from "@/lib/engine";
import {ensureTable} from "@/lib/db";
export async function GET(){
 try{const sql=await ensureTable();const rows=await sql`SELECT id,name,created_at FROM scenarios ORDER BY created_at DESC LIMIT 100`;return NextResponse.json(rows)}
 catch(e:any){return NextResponse.json({error:e.message},{status:503})}
}
export async function POST(req:Request){
 try{const workload=validateWorkload(await req.json());const result=estimate(workload);const id=randomUUID().replaceAll("-","").slice(0,16);const sql=await ensureTable();await sql`INSERT INTO scenarios(id,name,workload,result) VALUES(${id},${workload.name},${JSON.stringify(workload)}::jsonb,${JSON.stringify(result)}::jsonb)`;return NextResponse.json({id,name:workload.name},{status:201})}
 catch(e:any){return NextResponse.json({error:e.message||"Could not save scenario"},{status:503})}
}