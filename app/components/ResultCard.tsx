import { motion } from "framer-motion"

export default function ResultCard({ score }: { score: number }) {
  let verdict = ""
  let message = ""

  if (score < 12) {
    verdict = "There’s curiosity here."
    message = "Feelings take time."
  } else if (score < 19) {
    verdict = "You already like them."
    message = "There’s warmth and comfort."
  } else {
    verdict = "Let’s be honest."
    message = "You’re already emotionally invested."
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-10 max-w-md text-center"
    >
      <h2 className="text-2xl font-serif mb-2">{verdict}</h2>
      <p className="mb-6">{message}</p>

      <h3 className="text-xl font-semibold mb-4">
        So… will you be my Valentine? 💘
      </h3>

      <div className="flex flex-col gap-3">
        <button className="py-3 rounded-full bg-pink-400 text-white hover:bg-pink-500">
          Yes, obviously 💗
        </button>
        <button className="py-3 rounded-full bg-pink-100">
          I need a moment 🤍
        </button>
      </div>
    </motion.div>
  )
}
