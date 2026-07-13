import { howItWorksItems } from "../constants/data";
import Title from "./Title";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const HowItWorks = () => {
  return (
    <section className="section">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        {/* title */}
        <Title
          title="Featured Properties"
          text='Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click "View Details" for more information.'
        />

        {/* card wrapper */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {howItWorksItems.map((i) => (
            // card
            <motion.div
              variants={fadeInUp}
              key={i.id}
              className="border-grey-15 border bg-linear-to-br from-purple-500/20 to-20% p-5"
            >
              <p className="border-grey-15 border-b pb-3 text-neutral-400">
                {i.step}
              </p>
              <div className="mt-4">
                <h4>{i.title}</h4>
                <p className="mt-3.5">{i.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;
