import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const NavigationButton = () => {
  return (
    <motion.div variants={fadeIn} className="mt-10 flex items-center gap-5">
      <button className="prev-btn bg-grey-20 active:bg-grey-15 hover:bg-grey-10 flex aspect-square h-12 w-12 items-center justify-center rounded-full ring transition-colors">
        <RiArrowLeftLine size={30} />
      </button>
      <button className="next-btn bg-grey-20 active:bg-grey-15 hover:bg-grey-10 flex aspect-square h-12 w-12 items-center justify-center rounded-full ring transition-colors">
        <RiArrowRightLine size={30} />
      </button>
    </motion.div>
  );
};

export default NavigationButton;
