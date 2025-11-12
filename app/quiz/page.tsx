"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Answer {
  label: string;
  icon?: string;
}

interface Question {
  text: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    text: "What is your main reason for wanting to quit drinking?",
    answers: [
      { label: "Health", icon: "/icons/Health.svg" },
      { label: "Relationships", icon: "/icons/Relationships.svg" },
      { label: "Control", icon: "/icons/Control.svg" },
      { label: "Money", icon: "/icons/Money.svg" },
      { label: "Performance", icon: "/icons/Performance.svg" },
      { label: "Role model", icon: "/icons/RoleModel.svg" },
    ],
  },
  {
    text: "What do you think is the main reason you drink?",
    answers: [
      { label: "Stress or anxiety", icon: "/icons/StressOrAnxiety.svg" },
      { label: "Socializing", icon: "/icons/Socializing.svg" },
      { label: "Relaxation", icon: "/icons/Relaxation.svg" },
      { label: "Emotional escape", icon: "/icons/EmotionalEscape.svg" },
      { label: "Habit", icon: "/icons/Habit.svg" },
      { label: "Confidence boost", icon: "/icons/ConfidenceBoost.svg" },
    ],
  },
  {
    text: 'Do you ever drink to feel "normal" or fit in with others?',
    answers: [
      { label: "Yes", icon: "/icons/Yes.svg" },
      { label: "I'm not sure", icon: "/icons/Idk.svg" },
      { label: "No", icon: "/icons/No.svg" },
    ],
  },
  {
    text: "Do you sometimes feel like you're missing out if you don't participate in group activities or social events?",
    answers: [
      { label: "Yes", icon: "/icons/Yes.svg" },
      { label: "I'm not sure", icon: "/icons/Idk.svg" },
      { label: "No", icon: "/icons/No.svg" },
    ],
  },
  {
    text: "Do you often find yourself wanting to escape from your daily responsibilities or pressures?",
    answers: [
      { label: "Yes", icon: "/icons/Yes.svg" },
      { label: "I'm not sure", icon: "/icons/Idk.svg" },
      { label: "No", icon: "/icons/No.svg" },
    ],
  },
  {
    text: "Do you often seek ways to relax or unwind after a long, stressful day?",
    answers: [
      { label: "Yes", icon: "/icons/Yes.svg" },
      { label: "I'm not sure", icon: "/icons/Idk.svg" },
      { label: "No", icon: "/icons/No.svg" },
    ],
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const router = useRouter();

  const handleAnswerClick = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedAnswer(null);
      } else {
        router.push("/checkout");
      }
    }, 500);
  };

  const handleBack = () => {
    if (currentQuestion === 0) router.push("/landing");
    else {
      setCurrentQuestion((prev) => prev - 1);
      setSelectedAnswer(null);
    }
  };

  const question = questions[currentQuestion];
  const isYesNoQuestion = question.answers.every((a) =>
    ["Yes", "I'm not sure", "No"].includes(a.label)
  );

  const getBorderColor = (label: string) => {
    if (label === "Yes") return "#289F67";
    if (label === "I'm not sure") return "#FFC633";
    if (label === "No") return "#E35244";
    return "#F1F1F1";
  };

  return (
    <div className="flex flex-col items-center w-[375px] min-h-screen px-5 pt-6 pb-5 bg-[#F9F6F4] gap-8 mx-auto">
      {/* Top bar */}
      <div className="flex flex-col items-center w-[335px] h-[73px] gap-2">
        <div className="flex flex-row justify-between items-center w-full h-[36px]">
          <button className="w-6 h-6" onClick={handleBack}>
            <Image src="/icons/Back.svg" alt="Back" width={24} height={24} />
          </button>
          <div className="flex justify-center items-center w-60 h-36">
            <Image src="/icons/Logo.svg" alt="Logo" width={62} height={36} />
          </div>
          <span className="text-[16px] font-bold text-[#303030]">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>

        <div className="relative w-full h-1 bg-[#E4E4E4] rounded-full overflow-hidden">
          <div
            className="h-1 bg-[#767AF9] transition-all duration-300"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question text */}
      <div className="flex flex-col items-center text-center w-[335px] gap-4">
        <h1 className="text-[24px] font-semibold leading-[28px] text-[#303030]">
          {question.text}
        </h1>
      </div>

      {/* Answer buttons */}
      <div className="flex flex-col w-[335px] mt-10 gap-3">
        {question.answers.map((answer, idx) => {
          const isSelected = selectedAnswer === idx;
          const borderColor = getBorderColor(answer.label);
          const bgColor = isYesNoQuestion && isSelected ? borderColor : isSelected ? "#767AF9" : "white";
          const textColor = isYesNoQuestion && isSelected ? "white" : isSelected ? "white" : "#303030";

          return (
            <button
              key={idx}
              onClick={() => handleAnswerClick(idx)}
              disabled={selectedAnswer !== null}
              className="flex flex-row items-center w-full h-[56px] px-4 gap-3 border rounded-[8px] transition-all duration-300"
              style={{
                border: `1px solid ${borderColor}`,
                backgroundColor: bgColor,
                color: textColor,
              }}
            >
              {answer.icon && (
                <Image
                  src={answer.icon}
                  alt={answer.label}
                  width={24}
                  height={24}
                  style={{
                    // Only turn white when selected
                    filter: isYesNoQuestion && isSelected ? "brightness(0) invert(1)" : "none",
                  }}
                />
              )}
              <span className="text-[16px] font-semibold">{answer.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
