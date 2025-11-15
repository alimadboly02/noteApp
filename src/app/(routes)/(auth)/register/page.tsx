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
import { RegisterSchema, RegisterSchemaType } from "@/schema/register.schema";
import { registerAction } from "@/actions/regisiter.action";
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bounce, toast } from "react-toastify";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("")
  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
      defaultValues: {
        name: "",
        email: "",
        password: "",
        age: "",
        phone: "",
      },
  });
  async function  onSubmit(data: RegisterSchemaType) {
    setLoading(true);
    const res = await registerAction(data);

    console.log(res);
    if(res.msg=="done"){
      toast("Registration Successful", {
        type: "success",
        position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Bounce,
      });
      setLoading(false);
      router.push("/login");
    }
    else{
      setError(res.msg);
      setLoading(false);
    }
  }


  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap">
        {/* Left side image */}
        <div className="lg:w-5/12 hidden lg:flex justify-center items-center">
          <img className="w-full p-5" src={"/images/notes1.png"} alt="Notes" />
        </div>

        {/* Right side form */}
        <div className="lg:w-7/12 w-full flex justify-center items-center min-h-[calc(100vh_-_40px)] text-center">
          <div className="bg-white bg-opacity-25 shadow-md w-full max-w-md mx-auto p-5 rounded-md">
            <h1 className="font-bold text-xl">Sign Up Now</h1>
            <div className="pt-3">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 text-left">
                  {/* Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input type="text" placeholder="Enter Your Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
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

                  {/* Age */}
                  <FormField
                    name="age"
                    control={form.control}
                     render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Enter Your Age" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  <FormField
                    name="phone"
                    control={form.control}
                     render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter Your Phone Number"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {
                    error && <p className="text-red-500 text-sm text-center">{error}</p>
               
                  }

                  {/* Submit button */}
                  <Button type="submit" className="w-full">
                    Sign Up{loading ? <Spinner /> : null}
                  </Button>
                </form>
              </Form>

              {/* Login link */}
              <p className="mt-3">
                Already Have an Account?{" "}
                <Link className="text-blue-500" href={"/login"}>
                
                  Login 
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
