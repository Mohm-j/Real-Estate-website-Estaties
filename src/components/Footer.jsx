import { RiMailLine, RiSendPlaneFill } from "@remixicon/react";
import { footerItems, socialIcons } from "../constants/data";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Footer = () => {
  return (
    <footer className="pt-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-8 lg:gap-24"
      >
        {/* footer top */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr] lg:gap-12 xl:grid-cols-[1.5fr_0.7fr_0.7fr_0.7fr_0.7fr_0.7fr]">
          {/* footer brand */}
          <motion.div variants={fadeInUp}>
            {/* logo */}
            <div>
              <img
                src="/images/logo.png"
                alt="footer logo"
                width={114}
                height={34}
              />
            </div>

            {/* input field */}
            <div className="relative mt-6 flex w-full max-w-76.25 items-center gap-1.5">
              <span className="absolute top-1/2 left-4 -translate-y-1/2">
                <RiMailLine />
              </span>
              <input
                type="email"
                placeholder="Enter Your Email"
                className="border-grey-15 h-full w-full rounded-lg border p-5 indent-8 outline-none focus:border-purple-700"
              />
              <button className="absolute top-1/2 right-4 -translate-y-1/2 transition-colors hover:text-purple-600">
                <RiSendPlaneFill />
              </button>
            </div>
          </motion.div>

          {/* footer list */}

          {footerItems.map((i) => (
            <motion.div variants={fadeInUp} key={i.id}>
              <p className="mb-2 font-semibold text-white">{i.title}</p>
              <ul className="space-y-1.5">
                {i.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="transition hover:text-white hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* footer bottom */}
        <div className="border-gray-20 flex flex-wrap items-center justify-between border-t pt-6 pb-12">
          <div>
            <motion.p variants={fadeInUp}>
              &copy; {new Date().getFullYear()} Estatien.All Rights Reserved
            </motion.p>
            <motion.a
              variants={fadeInUp}
              href="#"
              className="hover:text-white hover:underline"
            >
              {" "}
              Terms & Conditions
            </motion.a>
          </div>
          <motion.div variants={fadeIn} className="mt-4 flex flex-wrap items-center gap-2">
            {socialIcons.map((icon, index) => (
              <a
                href="#"
                key={index}
                className="bg-grey-10 hover:bg-grey-20 flex h-12 w-12 items-center justify-center rounded-full transition-colors"
              >
                {<icon.icon />}
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
