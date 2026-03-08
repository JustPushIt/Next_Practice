"use client";

export default function About() {
  console.log("checking whether its a client or server component");
  return (
    <div>
      About Page
      <button onClick={() => alert("Hello")}>Click me</button>
    </div>
  );
}
