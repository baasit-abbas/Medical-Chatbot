import { ConnectToDataBase } from "@/app/lib/db";
import { User } from "@/app/models/user";
import { NextResponse } from "next/server";

export async function POST(req) {
    const data = await req.json()
    await ConnectToDataBase()
    if (!data.username || !data.email || !data.password){
        return NextResponse.json({error:'Full data was not provided'},{status:400})
    }
    const isUsername = await User.findOne({username:data.username})
    if (isUsername){
        return NextResponse.json({error:'This Username already exist'},{status:400})
    }
    const isEmail = await User.findOne({email:data.email})
    if (isEmail){
        return NextResponse.json({error:'This Email already exist'},{status:400})
    }
    await User.create(data)
    return NextResponse.json({message:'User registerd successfully'},{status:200})
}