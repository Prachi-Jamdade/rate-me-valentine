import { motion } from "framer-motion"
import clsx from "clsx"

type Props = {
  text: string
  onClick: () => void
}

export default function ChoiceCard({ text, onClick }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={clsx(
        "cursor-pointer",
        "w-full",
        "rounded-2xl",
        "px-6 py-5",
        "bg-white/70",
        "backdrop-blur-lg",
        "shadow-[0_8px_30px_rgb(0,0,0,0.06)]",
        "text-center",
        "text-lg sm:text-xl",
        "transition-all duration-200",
        "hover:bg-pink-100/70"
      )}
    >
      {text}
    </motion.div>
  )
}
