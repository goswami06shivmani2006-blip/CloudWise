import {NextResponse} from "next/server";
import {execSync} from "node:child_process";
export async function GET(){
 let commit=process.env.VERCEL_GIT_COMMIT_SHA||process.env.COMMIT_SHA||"local";
 try{if(commit==="local")commit=execSync("git rev-parse --short HEAD",{stdio:["ignore","pipe","ignore"]}).toString().trim()}catch{}
 return NextResponse.json({status:"ok",roll_no:process.env.ROLL_NO||"ADD_ROLL_NUMBER",problem:2,commit});
}