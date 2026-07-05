import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({ src: "./fonts/Poppins-ExtraBold.ttf", variable: "--font-poppins" });

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>
            The best URL shortner in the Market </p>
          <p className="px-53 text-center ">We are the most straightforward URL shortner in the world.
            Most of the url shortners will track you or ask you to give your details for login. We understand your needs and hence we have created Bitlink.
          </p>
           <div className='flex gap-3 text-white'>
            <Link href='/shorten'><button className='bg-purple-500 p-3 shadow-lg rounded-lg py-1 font-bold cursor-pointer'>Try Now</button></Link>
            <Link href='/github'><button className='bg-purple-500 p-3 shadow-lg rounded-lg py-1 font-bold cursor-pointer'>GitHub</button></Link>
        </div>
        </div>
        <div className="flex justify-start relative">
<Image className="mix-blend-darken" alt="an Image of vector" src={"/vector.jpg"} fill={true}/>
        </div>
      </section>
    </main>
  );
}
