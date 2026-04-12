import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProviders from "next-auth/providers/github"
import { User } from "../models/user";
import { ConnectToDataBase } from "./db";
import bcrypt from 'bcrypt'
import { convertReusedFlightRouterStateToRouteTree } from "next/dist/client/components/segment-cache/cache";

export const AuthOptions = {
    providers:[
        CredentialsProvider({
            name:'credentials',
            credentials:{
                username:{label:"username",type:"text"},
                email:{label:"email",type:"email"},
                password:{label:"password",type:"password"}
            },
            async authorize (credentials){
                await ConnectToDataBase()
                const user = await User.findOne({username:credentials.username,
                                            email:credentials.email})
                if (!user){
                    return null
                }
                const isValid = await bcrypt.compare(credentials.password,user.password)
                if (!isValid){
                    return null
                }
                return {
                    name:user.username,
                    email:user.email
                }
            }
        }),
        GitHubProviders({
            clientId:process.env.GITHUB_ID,
            clientSecret:process.env.GITHUB_SECRET
        })
    ],
    callbacks:{
        async signIn({user,account}){
            await ConnectToDataBase()
            if (account.provider === 'github'){
                const isExist = await User.findOne({email:user.email})
                if (isExist){
                    return true
                }
                await User.create({
                    username:user.name,
                    email:user.email,
                    password:'GITHUB'
                })
            }
            return true
        },
        async jwt({user,token}){
            await ConnectToDataBase()
            if (user){
                const dbUser = await User.findOne({username:user.name,email:user.email})
                token.id = dbUser._id
                token.name = dbUser.username
                token.email = dbUser.email
            }
            return token
        },
        async session({session,token}){
            if (token){
                session.id = token.id,
                session.name = token.name,
                session.email = token.email
            }
            return session
        }
    },
    pages:{
        signIn:'/login',
        signOut:'/',
        error:'/login',
    },
    session:{
        strategy:'jwt',
        maxAge: 30 * 24 * 60 * 60,
    }
}
