import { motion } from "framer-motion"
import ChoiceCard from "./ChoiceCard"

export default function QuestionCard({ data, onSelect }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-xl mx-auto px-5"
    >
      {/* Question */}
      <h2 className="text-2xl sm:text-3xl font-serif text-center mb-10 leading-snug">
        {data.question}
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-4">
        {data.options.map((opt: string, i: number) => (
          <ChoiceCard
            key={i}
            text={opt}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
    </motion.div>
  )
}
