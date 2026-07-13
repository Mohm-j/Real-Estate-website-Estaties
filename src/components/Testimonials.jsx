import { RiStarFill } from "@remixicon/react";
import { testimonialsItems } from "../constants/data";
import Title from "./Title";

import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import NavigationButton from "./NavigationButton";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Testimonials = () => {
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
          title="What Our Clients Say"
          text="Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs."
        />

        {/* card wrapper */}
        <motion.div variants={fadeIn}>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            navigation={{
              prevEl: ".prev-btn",
              nextEl: ".next-btn",
            }}
            autoplay={{
              delay: 3000,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 1.5,
              },
              1200: {
                slidesPerView: 2.5,
              },
            }}
            className="mt-10 lg:mt-14"
          >
            {testimonialsItems.map((i) => (
              // card
              <SwiperSlide
                className="border-grey-15 rounded-lg border p-6 lg:p-10"
                key={i.id}
              >
                {/* stars */}
                <div className="flex items-center gap-1.5 text-amber-500">
                  <RiStarFill
                    className="ring-grey-15 rounded-full ring"
                    size={24}
                  />
                  <RiStarFill
                    className="ring-grey-15 rounded-full ring"
                    size={24}
                  />
                  <RiStarFill
                    className="ring-grey-15 rounded-full ring"
                    size={24}
                  />
                  <RiStarFill
                    className="ring-grey-15 rounded-full ring"
                    size={24}
                  />

                  <RiStarFill
                    className="ring-grey-15 rounded-full ring"
                    size={24}
                  />
                </div>

                {/* card content */}
                <div className="my-4">
                  <h4>{i.title}</h4>
                  <p className="text-base">{i.text}</p>
                </div>

                {/* author info */}
                <div>
                  <p className="font-semibold text-white">{i.name}</p>
                  <p>{i.residential}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        {/* navigation btn */}
        <NavigationButton />
      </motion.div>
    </section>
  );
};

export default Testimonials;
