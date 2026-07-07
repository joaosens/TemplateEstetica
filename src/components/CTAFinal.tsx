import { motion } from "framer-motion";

const organicTransition = (duration: number) => ({
  duration,
  repeat: Infinity,
  ease: "easeInOut",
});

export default function AppBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-50 overflow-hidden bg-[#F8F6F2]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,.95)_0%,rgba(250,245,242,.72)_34%,rgba(248,246,242,0)_78%)]" />

      <motion.div
        animate={{
          x: [0, 24, -18, 0],
          y: [0, -18, 16, 0],
          scale: [1, 1.03, 0.99, 1],
          borderRadius: [
            "60% 40% 54% 46% / 46% 56% 44% 54%",
            "52% 48% 45% 55% / 54% 42% 58% 46%",
            "64% 36% 58% 42% / 48% 60% 40% 52%",
            "60% 40% 54% 46% / 46% 56% 44% 54%",
          ],
        }}
        transition={organicTransition(68)}
        className="absolute -left-72 -top-56 h-[980px] w-[980px] bg-[rgba(255,205,223,.42)] blur-[220px]"
      />

      <motion.div
        animate={{
          x: [0, -30, 22, 0],
          y: [0, 22, -18, 0],
          scale: [1, 0.98, 1.025, 1],
          borderRadius: [
            "45% 55% 52% 48% / 54% 45% 55% 46%",
            "58% 42% 46% 54% / 42% 58% 40% 60%",
            "49% 51% 59% 41% / 61% 39% 54% 46%",
            "45% 55% 52% 48% / 54% 45% 55% 46%",
          ],
        }}
        transition={organicTransition(58)}
        className="absolute right-[-260px] top-[8%] h-[860px] w-[860px] bg-[rgba(245,214,226,.34)] blur-[210px]"
      />

      <motion.div
        animate={{
          x: [0, 18, -24, 0],
          y: [0, 14, -18, 0],
          scale: [1, 1.02, 0.985, 1],
          borderRadius: [
            "55% 45% 42% 58% / 44% 56% 48% 52%",
            "42% 58% 56% 44% / 52% 45% 55% 48%",
            "60% 40% 48% 52% / 58% 42% 46% 54%",
            "55% 45% 42% 58% / 44% 56% 48% 52%",
          ],
        }}
        transition={organicTransition(72)}
        className="absolute bottom-[-320px] left-[15%] h-[760px] w-[760px] bg-[rgba(255,236,225,.30)] blur-[200px]"
      />

      <motion.div
        animate={{
          x: [0, -14, 18, 0],
          y: [0, -10, 12, 0],
          scale: [1, 1.015, 1, 1],
          borderRadius: [
            "46% 54% 58% 42% / 56% 44% 52% 48%",
            "57% 43% 48% 52% / 46% 58% 42% 54%",
            "50% 50% 60% 40% / 60% 40% 45% 55%",
            "46% 54% 58% 42% / 56% 44% 52% 48%",
          ],
        }}
        transition={organicTransition(64)}
        className="absolute left-[38%] top-[42%] h-[520px] w-[520px] bg-[rgba(255,255,255,.18)] blur-[180px]"
      />

      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(rgba(90,70,60,.16) .45px, transparent .45px)",
          backgroundSize: "7px 7px",
          maskImage:
            "radial-gradient(circle at center, rgba(0,0,0,.9), rgba(0,0,0,.45))",
          WebkitMaskImage:
            "radial-gradient(circle at center, rgba(0,0,0,.9), rgba(0,0,0,.45))",
        }}
      />
    </div>
  );
}