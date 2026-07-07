import { motion } from "framer-motion";

const transition = (duration: number) => ({
  duration,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "linear" as const,
});

export default function AppBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-50 overflow-hidden bg-[#F8F6F2]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 10%, rgba(255,255,255,.92) 0%, rgba(255,248,245,.45) 28%, transparent 72%)",
        }}
      />

      <motion.div
        animate={{
          x: [0, 40, -25, 0],
          y: [0, -30, 20, 0],
          rotate: [0, 4, -3, 0],
          scale: [1, 1.05, 0.98, 1],
          borderRadius: [
            "58% 42% 55% 45% / 42% 58% 44% 56%",
            "48% 52% 40% 60% / 54% 46% 58% 42%",
            "62% 38% 60% 40% / 48% 60% 40% 52%",
            "58% 42% 55% 45% / 42% 58% 44% 56%",
          ],
        }}
        transition={transition(52)}
        className="absolute -left-72 -top-52 h-[900px] w-[900px]"
        style={{
          background: "rgba(255,184,214,.55)",
          filter: "blur(130px)",
        }}
      />

      <motion.div
        animate={{
          x: [0, -35, 30, 0],
          y: [0, 35, -25, 0],
          rotate: [0, -5, 3, 0],
          scale: [1, 0.96, 1.04, 1],
          borderRadius: [
            "42% 58% 50% 50% / 55% 45% 55% 45%",
            "60% 40% 44% 56% / 46% 54% 40% 60%",
            "48% 52% 62% 38% / 60% 40% 48% 52%",
            "42% 58% 50% 50% / 55% 45% 55% 45%",
          ],
        }}
        transition={transition(60)}
        className="absolute right-[-260px] top-[5%] h-[850px] w-[850px]"
        style={{
          background: "rgba(245,205,220,.50)",
          filter: "blur(120px)",
        }}
      />

      <motion.div
        animate={{
          x: [0, 30, -35, 0],
          y: [0, -20, 25, 0],
          rotate: [0, 3, -4, 0],
          scale: [1, 1.03, 0.97, 1],
          borderRadius: [
            "52% 48% 62% 38% / 45% 55% 42% 58%",
            "40% 60% 50% 50% / 60% 40% 56% 44%",
            "58% 42% 44% 56% / 52% 48% 62% 38%",
            "52% 48% 62% 38% / 45% 55% 42% 58%",
          ],
        }}
        transition={transition(56)}
        className="absolute bottom-[-260px] left-[12%] h-[760px] w-[760px]"
        style={{
          background: "rgba(255,223,198,.48)",
          filter: "blur(120px)",
        }}
      />

      <motion.div
        animate={{
          x: [0, -20, 25, 0],
          y: [0, 18, -15, 0],
          scale: [1, 1.02, 0.98, 1],
          borderRadius: [
            "55% 45% 48% 52% / 60% 40% 55% 45%",
            "45% 55% 58% 42% / 44% 56% 42% 58%",
            "60% 40% 46% 54% / 52% 48% 60% 40%",
            "55% 45% 48% 52% / 60% 40% 55% 45%",
          ],
        }}
        transition={transition(66)}
        className="absolute left-[35%] top-[35%] h-[520px] w-[520px]"
        style={{
          background: "rgba(255,248,242,.42)",
          filter: "blur(95px)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(120,90,80,.18) .5px, transparent .5px)",
          backgroundSize: "8px 8px",
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
}