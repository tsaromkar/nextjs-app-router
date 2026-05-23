'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div>
      Hello World!
      <br /><br />
      <div>
        <button onClick={() => router.push("/contact")}>Click Me!</button>
        <br />
        <button onClick={() => router.push("/about?name=omkar")}>About us</button>
        <br />
        <Link href="/about">
          Go To About
        </Link>
        <br />
        <Link href="/product/123">
          Go To Product
        </Link>
        <br />
        <Link href="/category/electronics">
          Go To Category
        </Link>
        <br />
        <Link href="/category/electronics">
          Go To Category
        </Link>
        <br />
        <Link href="/server/services?id=123">
          Go To Server Services
        </Link>
        <br />
        <Link href="/client/services?id=456">
          Go To Client Services
        </Link>
        <br />
        <Link href="/server/floors/5">
          Go 5 Server Floors
        </Link>
        <br />
        <Link href="/client/floors/6">
          Go 6 Client Floors
        </Link>
      </div>
    </div>
  );
}
