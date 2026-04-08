import mongoose from "mongoose";

const MONGO_URL = process.env.MONGO_URL

let cache = global.mongoose

if (!cache){
    global.mongoose = cache = {conn:null,promise:null}
}

export async function ConnectToDataBase(){
    if (cache.conn){
        return cache.conn
    }
    else if (!cache.promise){
        cache.promise = mongoose.connect(MONGO_URL)
    }
    cache.conn = await cache.promise
    return cache.conn
}