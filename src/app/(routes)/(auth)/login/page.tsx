"use client";

import Link from "next/link";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, LoginSchemaType } from "@/schema/login.schema";
import { signIn } from "next-auth/react";

import { toast } from "react-toastify";
import { useState } from "react";
import { useRouter } from "next/navigation";

const resolveAfter3Sec = new Promise(resolve => setTimeout(resolve, 3000));
export default function Login() {
  
  const router = useRouter();
  const [loading, setLoading] = useState(false)

  // 1. Define your form.
  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password:""
    },
  })
 
  // 2. Define a submit handler.
   async function onSubmit(values: LoginSchemaType) {
     setLoading(true)
    const id = toast.loading("Please wait...")
    const data= await signIn("credentials",{
      redirect:false,
      email:values.email,
      password:values.password,
      callbackUrl:"/",
    })
    
    if(data?.ok){
toast.update(id, { render: "Login Successful", type: "success", isLoading: false,autoClose: 5000,closeOnClick:true });
      router.push("/");
    }else{
      toast.update(id, { render: `${data?.error}`, type: "error", isLoading: false ,autoClose: 5000,closeOnClick:true});

    }

    console.log("🚀 ~ onSubmit ~ data:", data);
    setLoading(false)
  }

  return (
    <main className="container mx-auto px-4">
      <div className="flex flex-wrap">
        {/* Left side image */}
        <div className="lg:w-5/12 hidden lg:flex justify-center items-center">
          <img className="w-full p-5" src={"/images/notes1.png"} alt="Notes" />
        </div>

        {/* Right side login form */}
        <div className="lg:w-7/12 w-full flex justify-center items-center min-h-[calc(100vh_-_40px)] text-center">
          <div className="bg-white bg-opacity-25 shadow-md w-full max-w-md mx-auto p-5 rounded-md">
            <h1 className="font-bold text-xl">Sign In Now</h1>

            <div className="pt-3">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 text-left">
                  {/* Email */}
                  <FormField
                    name="email"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="Enter Your Email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Password */}
                  <FormField
                    name="password"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            type="password"
                            placeholder="Enter Your Password"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Submit button */}
                  <Button disabled={loading} type="submit" className="w-full">
                    Login
                  </Button>
                </form>
              </Form>

              {/* Register link */}
              <p className="mt-3">
                Don't Have an Account?{" "}
                <Link className="text-blue-500" href={"/register"}>
                  Register Now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
