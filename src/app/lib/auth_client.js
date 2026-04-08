
export class API{
    static async fetch(endpoint,options={}){
        const {method='GET',data} = options
        const res = await fetch(`${endpoint}`,{
            method:method,
            headers:{
                'Content-Type':'application/json'
                },
            body:data? JSON.stringify(data) : undefined
        })
        return res.json()
    }
    static async get(endpoint){
        return await this.fetch(endpoint)
    }
    static async post(endpoint,data){
        return await this.fetch(endpoint,{
            method:'POST',
            data
        })
    }
    static async put(endpoint,data){
        return await this.fetch(endpoint,{
            method:'PUT',
            data
        })
    }
    static async delete(endpoint,data){
        return await this.fetch(endpoint,{
            method:'DELETE',
            data
        })
    }
}



