import { featuredItems } from "../constants/data";
import Title from "./Title";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import NavigationButton from "./NavigationButton";

import { motion } from "motion/react";
import { fadeIn, fadeInUp, staggerContainer } from "../motion/animation";

const Featured = () => {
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
          title="Navigating the Estatein Experience"
          text="At Estatein, we've designed a straightforward process to help you find and purchase your dream property with ease. Here's a step-by-step guide to how it all works."
          link="View All Properties"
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

            className="mt-10 lg:mt-16"
          >
            {featuredItems.map((i) => (
              // card
              <SwiperSlide
                key={i.id}
                className="border-grey-15 rounded-xl border p-6"
              >
                {/* image */}
                <div>
                  <img
                    src={i.img}
                    alt={i.title}
                    width={354}
                    height={255}
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>
                {/* content */}
                <div className="mt-3.5">
                  <h4>{i.title}</h4>
                  <p>{i.text}</p>
                  <div className="my-4 flex flex-wrap items-center gap-2">
                    {i.icons.map((item, index) => (
                      // box
                      <div
                        key={index}
                        className="ring-grey-15 bg-grey-10 flex gap-1.5 rounded-[28px] p-3 ring"
                      >
                        <span>
                          <img
                            src={item.icon}
                            alt="icon"
                            width={20}
                            height={20}
                          />
                        </span>
                        <p className="text-sm">{item.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* price & btn */}
                  <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                    <p className="grid gap-1 font-semibold">
                      Price
                      <span className="text-lg text-white">
                        ${i.price.toLocaleString()}
                      </span>
                    </p>
                    <button className="secondary-btn">
                      View All Properties
                    </button>
                  </div>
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

export default Featured;
