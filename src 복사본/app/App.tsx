import { useState } from "react";
import spaceImg from "../imports/chahee_deep_space_photography_sparse_stars_gently_glowing_mut_993c69da-3622-4fa4-881b-c7be61c53747_2-effectapp-6.png";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import postcardImg from "../imports/_________________2.png";
import polaroidImg from "../imports/ChatGPT_Image_2026____6____2__________11_37_28-removebg-preview.png";
import envelopeClosedImg from "../imports/IMG_6595.PNG";
import envelopeOpenImg from "../imports/IMG_6594.PNG";

type View = "closed" | "open" | "postcard" | "polaroid";

export default function App() {
  /* MARKER-MAKE-KIT-INVOKED */
  const [view, setView] = useState<View>("closed");

  const handleEnvelopeClick = () => {
    if (view === "closed") setView("open");
    else if (view === "open") setView("closed");
  };

  const handleBackdropClick = () => {
    if (view === "postcard" || view === "polaroid") setView("open");
  };

  return (
    <div
      className="min-h-screen flex items-end justify-center relative overflow-hidden pb-10"
      style={{ fontFamily: "'Lora', Georgia, serif", background: "#000" }}
    >
      {/* Static space background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(${spaceImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Paper noise overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
          opacity: 0.6,
        }}
      />

      {/* Envelope scene */}
      <div className="relative flex flex-col items-center select-none">
        <div className="relative" style={{ width: 420, height: 280 }}>

          {/* Envelope image — crossfades between open/closed */}
          <motion.div
            className="absolute cursor-pointer"
            style={{ left: 40, right: 40, top: 0, bottom: 0, zIndex: 1 }}
            onClick={handleEnvelopeClick}
            whileHover={view === "closed" ? { scale: 1.03 } : {}}
            transition={{ duration: 0.2 }}
          >
            {/* Closed envelope */}
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: view === "closed" ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <ImageWithFallback
                src={envelopeClosedImg}
                alt="닫힌 편지봉투"
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }}
              />
            </motion.div>

            {/* Open envelope */}
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: view !== "closed" ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <ImageWithFallback
                src={envelopeOpenImg}
                alt="열린 편지봉투"
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }}
              />
            </motion.div>
          </motion.div>

          {/* Contents emerging from envelope */}
          <AnimatePresence>
            {view !== "closed" && (
              <div
                className="absolute left-0 right-0"
                style={{ bottom: "56%", zIndex: 0 }}
              >
                {/* Polaroid — behind */}
                <motion.div
                  className="absolute cursor-pointer"
                  style={{ left: "62.5%", bottom: 0, zIndex: 10 }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: -110, opacity: 1 }}
                  exit={{ y: 60, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
                  whileHover={{ y: -124, transition: { duration: 0.2 } }}
                  onClick={(e) => { e.stopPropagation(); setView("polaroid"); }}
                >
                  <ItemThumb img={polaroidImg} alt="폴라로이드" rotate={8} width={85} />
                </motion.div>

                {/* Postcard — in front */}
                <motion.div
                  className="absolute cursor-pointer"
                  style={{ left: "18.5%", bottom: 0, zIndex: 20 }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: -110, opacity: 1 }}
                  exit={{ y: 60, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
                  whileHover={{ y: -124, transition: { duration: 0.2 } }}
                  onClick={(e) => { e.stopPropagation(); setView("postcard"); }}
                >
                  <ItemThumb img={postcardImg} alt="작품 설명 엽서" rotate={-5} width={200} />
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Hint text */}
        <AnimatePresence mode="wait">
          {view === "closed" && (
            <motion.p
              key="hint-closed"
              className="mt-4 text-sm"
              style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              클릭하여 열기
            </motion.p>
          )}
          {view === "open" && (
            <motion.p
              key="hint-open"
              className="mt-28 text-sm"
              style={{ color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              엽서 또는 폴라로이드를 클릭하세요
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen expanded view */}
      <AnimatePresence>
        {(view === "postcard" || view === "polaroid") && (
          <>
            <motion.div
              className="fixed inset-0 cursor-pointer"
              style={{ background: "rgba(20, 12, 5, 0.75)", backdropFilter: "blur(8px)", zIndex: 50 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={handleBackdropClick}
            />

            {view === "postcard" && (
              <motion.div
                className="fixed cursor-pointer flex flex-col items-center"
                style={{ zIndex: 60, top: "50%", left: "50%", x: "-50%", y: "-50%" }}
                initial={{ scale: 0.2, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: -1 }}
                exit={{ scale: 0.2, opacity: 0, rotate: -5 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleBackdropClick}
              >
                <div
                  style={{
                    width: "min(660px, 88vw)",
                    maxHeight: "80vh",
                    borderRadius: 6,
                    overflow: "hidden",
                    boxShadow: "0 32px 100px rgba(20,12,5,0.6)",
                  }}
                >
                  <ImageWithFallback
                    src={postcardImg}
                    alt="Pale Blue Dot 작품 설명 엽서"
                    style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                  />
                </div>
                <p className="mt-4 text-sm" style={{ color: "rgba(253,248,240,0.4)", letterSpacing: "0.1em" }}>
                  클릭하여 닫기
                </p>
              </motion.div>
            )}

            {view === "polaroid" && (
              <motion.div
                className="fixed cursor-pointer flex flex-col items-center"
                style={{ zIndex: 60, top: "50%", left: "50%", x: "-50%", y: "-50%" }}
                initial={{ scale: 0.2, opacity: 0, rotate: 8 }}
                animate={{ scale: 1, opacity: 1, rotate: 3 }}
                exit={{ scale: 0.2, opacity: 0, rotate: 8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleBackdropClick}
              >
                <div
                  style={{
                    width: "min(380px, 80vw)",
                    borderRadius: 4,
                    overflow: "hidden",
                    boxShadow: "0 32px 100px rgba(20,12,5,0.6)",
                  }}
                >
                  <ImageWithFallback
                    src={polaroidImg}
                    alt="Pale Blue Dot 폴라로이드"
                    style={{ width: "100%", display: "block" }}
                  />
                </div>
                <p className="mt-4 text-sm" style={{ color: "rgba(253,248,240,0.4)", letterSpacing: "0.1em" }}>
                  클릭하여 닫기
                </p>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Small thumbnail shown peeking from envelope ─── */
function ItemThumb({
  img,
  alt,
  rotate,
  width,
}: {
  img: string;
  alt: string;
  rotate: number;
  width: number;
}) {
  return (
    <div
      style={{
        width,
        borderRadius: 4,
        overflow: "hidden",
        boxShadow: "2px 8px 24px rgba(20,12,5,0.3)",
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <ImageWithFallback
        src={img}
        alt={alt}
        style={{ width: "100%", display: "block" }}
      />
    </div>
  );
}
