import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const features = [
    {
      title: "Fast",
      description: "Real-time streamed responses, with what's happening in the background.",
    },
    {
      title: "Task Automation",
      description: "Automate your daily tasks and workflows seamlessly.",
    },
    {
      title: "Personalized Experience",
      description: "Get tailored responses and suggestions based on your preferences.",
    },
  ]
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 from-white to-gray-50/50">
      {/* Background Pattern  */}

      <div className="absolute inset-0 -z-10 h-full bg-white bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:6rem_4rem]"/>
      
      <section className="w-full px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8 flex flex-col items-center space-y-10 text-center">
        {/* Hero Content */}
        <header className="space-y-6">
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Ultimate AI Assistant
          </h1>
          <p className="max-w-[600px] text-lg text-gray-600 md:text-xl/relaxed xl:text-2xl/relaxed">
            Meet your new AI chat companion that goes beyond conversation. it can actually do things for you.
          <br />
          <span className="text-gray-400 text-sm">
            Powered by IBM&apos;s WxFlows & LangChain and Gemini&apos;s API            
          </span>
          <br />
          <span className="text-sm text-gray-400">Developed by <a href="https://srimal.me">Srimal Fernando</a></span>
          </p>
        </header>

        <SignedIn>
          <Link href="/dashboard" >
            <button className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 rounded-full hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Get Started <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-900/20 to-gray-800/20 blur-xl opacity-5 group-hover:opcity-100"></div>
            </button>
          </Link>
        </SignedIn>

        <SignedOut>
          <SignInButton mode="modal"
           fallbackRedirectUrl={"/dashboard"}
           forceRedirectUrl={"/dashboard"}>
            <button className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-gradient-to-r from-gray-900 to-gray-800 rounded-full hover:from-gray-800 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Sign Up<ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-900/20 to-gray-800/20 blur-xl opacity-5 group-hover:opcity-100"></div>
            </button>
          </SignInButton>
        </SignedOut>
        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 pt-8 max-w-3xl mx-auto">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center">
              <div className="text-2xl font-semibold text-gray-900">{feature.title}</div>
              <div className="text-sm text-gray-600 mt-1">{feature.description}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  ); 
}
