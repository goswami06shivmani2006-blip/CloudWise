import {NextResponse} from "next/server";
import {estimate,validateWorkload} from "@/lib/engine";
export async function POST(req:Request){
 try{const body=await req.json();const workload=validateWorkload(body);return NextResponse.json({...estimate(workload),workload});}
 catch(e:any){return NextResponse.json({error:e.message||"Invalid workload"},{status:400});}
}