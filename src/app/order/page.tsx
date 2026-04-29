"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";

export default function Order() {
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    router.push("/contact");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-xl 'w-[400px] space-y-4 shadow-lg"
      >
        <h1 className="text-2xl text-cyan-400">Place Order</h1>

        <input placeholder="Name" className="w-full p-3 bg-cyan-900 rounded" />
        <input placeholder="Phone" className="w-full p-3 bg-cyan-900 rounded" />
        <input placeholder="Bike" className="w-full p-3 bg-cyan-900 rounded" />

        <button
          type="submit"
          className="w-full bg-cyan-400 text-cyan-900 py-3 rounded hover:bg-cyan-300"
        >
          Confirm Order
        </button>
      </form>
    </div>
  );
}