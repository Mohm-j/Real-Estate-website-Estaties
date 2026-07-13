import { RiArrowRightUpLongLine } from "@remixicon/react";
import { heroStats } from "../constants/data";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Hero = () => {
  return (
    <section className="max-lg:py-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-14 lg:grid-cols-[1fr_0.9fr]"
      >
        {/* content */}
        <div className="flex flex-col justify-center md:py-12">
          <motion.h1
            variants={fadeInUp}
            className="text-2xl text-white sm:text-3xl md:text-4xl lg:text-5xl"
          >
            Discover Your Dream Property with Estatein
          </motion.h1>
          <motion.p variants={fadeInUp} className="my-[16px_32px] max-w-160">
            Your journey to finding the perfect property begins here. Explore
            our listings to find the home that matches your dreams.
          </motion.p>

          {/* btn wrapper */}
          <div className="mt-5 flex flex-wrap gap-3.5">
            <motion.button variants={fadeInUp} className="primary-btn">
              Learn More
            </motion.button>
            <motion.button variants={fadeInUp} className="secondary-btn">
              Browse Properties
            </motion.button>
          </div>

          {/* stats wrapper */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-12">
            {heroStats.map((i) => (
              // card
              <motion.div
                variants={fadeInUp}
                key={i.id}
                className={`border-grey-10 rounded-xl border px-5 py-3.5 text-center ${i.id === 3 ? "max-sm:col-span-2" : ""} lg:text-left`}
              >
                <h3 className="text-3xl font-semibold text-white">
                  {i.value}
                  {i.id === 2 ? "k" : ""}
                </h3>
                <p>{i.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
        {/* banner */}
        <motion.figure variants={fadeIn} className="relative">
          <img
            src="/images/hero-banner.png"
            alt="hero banner"
            width={690}
            height={622}
            className="h-full w-full object-cover"
          />

          {/* animated text */}
          <div className="bg-grey-08 ring-grey-15 absolute aspect-square rounded-full p-2.5 ring max-lg:-bottom-16 max-lg:left-1/2 max-lg:-translate-x-1/2 lg:top-10 lg:-left-16">
            <div className="relative">
              <img
                src="/images/text-shape.svg"
                alt="text shape"
                width={106}
                height={106}
                className="text-shape"
              />

              <button className="bg-grey-10 ring-grey-15 absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ring transition-colors hover:text-white">
                <RiArrowRightUpLongLine size={24} />
              </button>
            </div>
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
};

export default Hero;
