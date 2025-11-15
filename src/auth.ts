
import { AuthOptions, NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import CredentialsProvider from "next-auth/providers/credentials"


 export const authOptions:NextAuthOptions = {
 providers:[
    Credentials({
        name: "Credentials",
        credentials: {
          email: {},
          password: {},
        },
        authorize: async (credentials) => {
          try{
            const response = await fetch(`https://note-sigma-black.vercel.app/api/v1/users/signIn`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email:credentials?.email,
              password:credentials?.password,
            }),
          });
          const data = await response.json();

          console.log("🚀 ~ data:", data);

          const decode=JSON.parse(atob(data.token.split(".")[1]));
          if (!response.ok) {
            throw new Error(data?.msg|| "Sign-in failed");
          }
          return{
            id:decode.id,
            token:data.token
          }

          } catch (err) {
            throw new Error((err as Error).message || "Sign-in failed");
            
          }
          
        },
    })
 ],
 callbacks:{
  async jwt({token,user}){
    if(user){
      token.token=user.token;
    }
    return token
  },
  async session({session}){
    return session;
  }
 },
 pages:{
    signIn: "/login",
  },

}