"use client";

import "../globals.css";
import Image from "next/image";
import { useEffect, useState } from "react";

//Top mobile bar
function CheckoutTopBar() {
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 0 ? 14 * 60 + 59 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="w-full flex items-center px-5 py-5 bg-[#FFC633] h-[76px]">
      <div className="w-[62px] h-[36px] relative">
        <Image src="/icons/Logo.svg" alt="Logo" fill priority />
      </div>
      <div className="flex-grow" />
      <div className="flex items-center gap-2.5 w-auto h-[28px] whitespace-nowrap">
        <span className="font-bold text-[18px] leading-[22px] text-[#303030]">
          Reserved price for:
        </span>
        <span className="font-bold text-[24px] leading-[28px] text-[#6A61F1]">
          {`${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`}
        </span>
      </div>
    </div>
  );
}

//Info
function Info({
  icon = "/test.svg",
  label = "Drinking patterns",
  title = "Imbalanced",
}: {
  icon?: string;
  label?: string;
  title?: string;
}) {
  return (
    <div className="flex flex-row items-center gap-2.5">
      <div className="box-border flex items-center justify-center w-[32px] h-[32px] p-[4px] bg-[#F4F4FF] border border-[#767AF9] rounded-[4px]" aria-hidden>
        <div className="w-[24px] h-[24px] relative">
          <Image src={icon} alt="" fill className="object-contain" />
        </div>
      </div>
      <div className="flex flex-col justify-center items-start">
        <span className="text-[10px] leading-[12px] text-[#303030]">{label}</span>
        <span className="font-bold text-[12px] leading-[14px] text-[#303030]">{title}</span>
      </div>
    </div>
  );
}

//Summaries
function Summary({
  icon,
  label,
  value,
  valueColor,
  percentage,
  barColor,
}: {
  icon: string;
  label: string;
  value: string;
  valueColor: string;
  percentage: string;
  barColor: string;
}) {
  return (
    <div className="w-[335px] h-[72px] flex items-center gap-4 border border-[#767AF9] rounded-[8px] p-[16px_12px]">
      {/*Icon*/}
      <div className="w-[40px] h-[40px] relative">
        <div className="absolute w-[40px] h-[40px] bg-[#F0F1FF] border border-[#767AF9] rounded-[4px]" />
        <div className="absolute w-[28px] h-[28px] left-[6px] top-[6px]">
          <Image src={icon} alt="" fill className="object-contain" />
        </div>
      </div>

      {/*Difficulty and name*/}
      <div className="w-[259px] h-[40px] flex items-center justify-between">
        <div className="flex flex-col justify-between h-[40px]">
          <span
            className="font-bold text-[10px] leading-[12px] px-2 py-[2px] rounded-[4px] uppercase w-max text-left"
            style={{ backgroundColor: valueColor, color: "#fff" }}
          >
            {value}
          </span>
          <span className="font-bold text-[16px] leading-[20px] text-[#303030] truncate">
            {label}
          </span>
        </div>

        {/*Percentage bar and percentage*/}
        <div className="flex items-center gap-2">
          <div className="w-[88px] h-[6px] bg-[#E4E4E4] rounded-[8px]">
            <div
              className="h-[6px] rounded-[8px]"
              style={{ width: percentage, backgroundColor: barColor }}
            />
          </div>
          <span className="text-[14px] font-bold leading-[16px] text-[#303030]">
            {percentage}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const [gender, setGender] = useState<"male" | "female">("female"); // default

  useEffect(() => {
    const savedGender = localStorage.getItem("gender");
    if (savedGender === "male" || savedGender === "female") {
      setGender(savedGender);
    }
  }, []);

  const planImage = gender === "male" ? "/MaleB&A.png" : "/FemaleB&A.png";

  return (
    <div className="flex flex-col w-[375px] min-h-screen mx-auto bg-[#F9F6F4]">
      <CheckoutTopBar />

      <div className="flex-grow bg-white w-full flex flex-col items-center justify-start pt-6 pb-6">
        <div className="w-[335px]">
          {/*Main*/}
          <div className="w-[335px] h-[387px] flex flex-col items-start gap-6">
            <h1
              className="w-[335px] h-[56px] font-bold text-[24px] leading-[28px] text-[#303030]"
              style={{ fontFamily: "Figtree, system-ui, sans-serif" }}
            >
              Your personalized Alcohol-Free Plan is ready!
            </h1>

            <div className="w-[335px] h-[43px] flex flex-row items-start gap-[20px]" aria-hidden>
              <div className="w-[147.5px] h-[32px] flex items-center">
                <Info icon="/icons/Patterns.svg" label="Drinking patterns" title="Imbalanced" />
              </div>
              <div className="w-[1px] h-[43px] bg-[#767AF9] self-stretch" />
              <div className="w-[147.5px] h-[40px] flex items-center">
                <Info icon="/icons/Target.svg" label="Drinking patterns" title="Imbalanced" />
              </div>
            </div>

            <div className="w-[335px] h-[240px] rounded-[8px] overflow-hidden relative" style={{ background: "#eaeaea" }}>
              <Image src={planImage} alt="plan visual" fill className="object-cover" priority />
            </div>
          </div>

          {/*Summary*/}
          <div className="w-[335px] h-[364px] flex flex-col items-start gap-6 mt-6">
            <h2
              className="w-[335px] h-[28px] font-bold text-[24px] leading-[28px] text-[#303030]"
              style={{ fontFamily: "Figtree, system-ui, sans-serif" }}
            >
              Your Personal Summary
            </h2>

            <div className="flex flex-col gap-4">
              <Summary icon="/icons/DesireToChange.svg" value="VERY STRONG" valueColor="#289F67" label="Desire to Change" barColor="#289F67" percentage="92%" />
              <Summary icon="/icons/Cravings.svg" value="TOO HIGH" valueColor="#E35244" label="Cravings" barColor="#E35244" percentage="84%" />
              <Summary icon="/icons/MentalBlock.svg" value="TOO HIGH" valueColor="#E35244" label="Mental blocks" barColor="#E35244" percentage="74%" />
              <Summary icon="/icons/Stress.svg" value="MODERATELY HIGH" valueColor="#FFC633" label="Stress" barColor="#FFC633" percentage="52%" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
