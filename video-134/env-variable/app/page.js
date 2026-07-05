import Image from "next/image";

export default function Home() {
  return (
  <div>
    Hey this home .The id is {process.env.NEXT_PUBLIC_ID} and name is {process.env.NAME} and secret is {process.env.SECRET}
  </div>
  );
}
