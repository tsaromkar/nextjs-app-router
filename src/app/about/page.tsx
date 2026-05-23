// "use client";

// import { useSearchParams } from "next/navigation";

export default function About({params}: {params: {name: string}}) {
  // const searchParams = useSearchParams();
  // const name = searchParams.get("name");
  const name = params.name;
  
  return (
    <div>
      This is the about us page.
      {name && <p>Hello, {name}!</p>}
    </div>
  );
}   