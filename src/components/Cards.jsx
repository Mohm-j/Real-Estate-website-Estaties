import { RiArrowRightUpLine } from "@remixicon/react";
import { CardsItems } from "../constants/data";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Cards = () => {
  return (
    <section>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="border-grey-15 container grid grid-cols-2 gap-2.5 rounded-2xl border-y py-3 lg:grid-cols-4"
      >
        {CardsItems.map((i) => (
          // card
          <motion.div
            variants={fadeInUp}
            className="bg-grey-10 ring-grey-15 rounded-xl px-3.5 py-4 ring"
            key={i.id}
          >
            <span className="mb-1.5 flex cursor-pointer justify-self-end transition-colors hover:text-white">
              <RiArrowRightUpLine size={24} />
            </span>
            <div className="mx-auto max-w-max">
              <img src={i.icon} alt={i.label} width={48} height={48} />
            </div>
            <p className="mt-3.5 text-center font-semibold text-white">
              {i.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Cards;
