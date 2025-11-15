import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import { useRef } from "react";

const SECTION_HEIGHT = 900;

export const Hero = () => {
  return (
    <section
      id="hero"
      data-section
      className="relative w-full overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 dark:from-ink dark:via-slate-950 dark:to-ink"
    >
      <div
        style={{ height: `calc(${SECTION_HEIGHT}px + 100vh)` }}
        className="relative w-full"
      >
        <CenterImage />
        <ParallaxImages />
        <HeroContent />
        {/* Seamless transition gradient - blends into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-[800px] bg-gradient-to-b from-transparent via-slate-900/20 to-white dark:via-slate-950/20 dark:to-[#0c1018]" />
      </div>
    </section>
  );
};

const CenterImage = () => {
  const { scrollY } = useScroll();

  const clip1 = useTransform(scrollY, [0, 1200], [25, 0]);
  const clip2 = useTransform(scrollY, [0, 1200], [75, 100]);

  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;

  const backgroundSize = useTransform(
    scrollY,
    [0, SECTION_HEIGHT + 500],
    ["170%", "100%"]
  );
  const opacity = useTransform(
    scrollY,
    [SECTION_HEIGHT, SECTION_HEIGHT + 500],
    [1, 0]
  );

  return (
    <motion.div
      className="sticky top-0 z-0 h-screen w-full"
      style={{
        clipPath,
        backgroundSize,
        opacity,
        backgroundImage:
          "url(https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3)",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

const ParallaxImages = () => {
  return (
    <div className="absolute inset-0 z-[1] w-full px-4 pt-[200px] sm:px-6 lg:px-8">
      <ParallaxImg
        src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3"
        alt="Film camera setup"
        start={-200}
        end={200}
        className="w-1/3 rounded-2xl"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3"
        alt="Cinematic film production"
        start={200}
        end={-250}
        className="mx-auto w-2/3 rounded-2xl"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?q=80&w=2370&auto=format&fit=crop&ixlib=rb-4.0.3"
        alt="Cinematography equipment"
        start={-200}
        end={200}
        className="ml-auto w-1/3 rounded-2xl"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3"
        alt="Film production scene"
        start={0}
        end={-500}
        className="ml-24 w-5/12 rounded-2xl"
      />
    </div>
  );
};

interface ParallaxImgProps {
  className?: string;
  alt: string;
  src: string;
  start: number;
  end: number;
}

const ParallaxImg = ({ className, alt, src, start, end }: ParallaxImgProps) => {
  const ref = useRef<HTMLImageElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);

  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`;

  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      ref={ref}
      style={{ transform, opacity }}
    />
  );
};

const HeroContent = () => {
  const { scrollY } = useScroll();
  // Text stays visible longer - fades out between 800-1200px instead of 0-400px
  const opacity = useTransform(scrollY, [0, 800, 1200], [1, 1, 0]);
  const y = useTransform(scrollY, [0, 800, 1200], [0, 0, -80]);
  const scale = useTransform(scrollY, [0, 800, 1200], [1, 1, 0.95]);

  return (
    <motion.div
      className="absolute inset-0 z-[2] flex items-center justify-center"
      style={{ opacity, y, scale }}
    >
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm uppercase tracking-[0.6em] text-white/80 dark:text-white/70"
        >
          dangelov.visuals
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 font-display text-4xl leading-tight text-white sm:text-6xl lg:text-7xl drop-shadow-lg"
        >
          Indie cinematographer crafting tactile frames with soft gradients and
          bold light.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 max-w-2xl mx-auto text-base text-white/90 sm:text-lg drop-shadow-md"
        >
          I combine analog instincts with nimble digital workflows to help
          independent artists, fashion brands, and doc crews tell luminous
          stories across Europe.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blush-400 to-dusk-400 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-blush-400/30 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blush-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush-300"
          >
            Book a shoot
            <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="https://www.instagram.com/dangelov_ivanov/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
          >
            <FiPlay />
            Latest reel
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

