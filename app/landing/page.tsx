"use client";

import "../globals.css";


import Image from "next/image";
import { useRouter } from "next/navigation";

// Reusable gender card component
function GenderCard({
  src,
  label,
  onClick,
}: {
  src: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="box-border flex flex-col items-start w-[162px] h-[200px] border-2 border-[#5349DB] rounded-[10px] cursor-pointer overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.04)] self-stretch"
      role="button"
      aria-label={label}
    >
      {/* Image container */}
      <div className="w-[160px] h-[140px] bg-[#F0EFFB] relative overflow-hidden flex-none order-0 flex-grow">
        <Image
          src={src}
          alt={label}
          fill
          className="object-cover"
          sizes="160px"
          priority
        />
      </div>

      {/* Label section */}
      <div className="flex flex-row justify-center items-center w-[162px] h-[60px] bg-[#5349DB] self-stretch">
        <span className="text-white text-[18px] font-semibold leading-[22px] text-center">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const router = useRouter();

  const handleSelect = (gender: string) => {
    localStorage.setItem("gender", gender);
    router.push("/quiz");
  };

  return (
    <div className="flex flex-col items-center px-5 pt-6 pb-5 gap-8 bg-[#F9F6F4] w-[375px] min-h-screen mx-auto">
      {/* Top bar / Logo area */}
      <div className="flex flex-col items-center w-[335px] h-[60px]">
<div className="flex justify-center items-center w-[335px] h-[36px]">
          <Image
            src="/icons/Logo.svg"
            alt="Logo"
            width={62}
            height={36}
            priority
          />
      </div>

      </div>

      {/* Headline section */}
      <div className="flex flex-col items-center text-center gap-3 w-[335px]">
        <h1 className="text-[24px] leading-[28px] font-semibold text-[#303030]">
          What is your gender?
        </h1>
        <p className="text-[14px] leading-[18px] text-[#303030]">
          We will use this to personalize your plan
        </p>
      </div>

      {/* Gender selection cards */}
      <div className="flex flex-row justify-between items-start w-[335px]">
        <GenderCard
          src="/male.png"
          label="Male"
          onClick={() => handleSelect("male")}
        />
        <GenderCard
          src="/female.png"
          label="Female"
          onClick={() => handleSelect("female")}
        />
      </div>
    </div>
  );
}
