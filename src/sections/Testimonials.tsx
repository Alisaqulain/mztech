import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const testimonials = [
  {
    name: 'Ahmed Al-Mansoori',
    role: 'Homeowner, Dubai Marina',
    content:
      'MZ Technicals provided exceptional AC service. The team was professional, punctual, and the work was flawless. Highly recommended!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    name: 'Sarah Johnson',
    role: 'Business Owner, Downtown Dubai',
    content:
      'Their electrical maintenance service saved us from a major issue. Quick response and expert workmanship. Will definitely use again.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?img=47',
  },
  {
    name: 'Mohammed Hassan',
    role: 'Property Manager, JBR',
    content:
      'We use MZ Technicals for all our maintenance needs across multiple properties. Reliable, skilled, and always delivers quality work.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?img=33',
  },
  {
    name: 'Fatima Al-Zahra',
    role: 'Homeowner, Palm Jumeirah',
    content:
      'The painting service was excellent. They transformed our home beautifully. Professional team and attention to detail.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?img=45',
  },
  {
    name: 'Khalid Al-Rashid',
    role: 'Restaurant Owner, Deira',
    content:
      'Outstanding plumbing services! Fixed our issues quickly and efficiently. The team is trustworthy and prices are fair.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?img=51',
  },
]

export default function Testimonials() {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4">
            <span className="text-gradient">What Clients Say</span>
          </h2>
          <p className="text-xl text-text-dark max-w-2xl mx-auto">
            Trusted by hundreds of satisfied customers across Dubai
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-8 md:p-10 border border-white/10 h-full flex flex-col"
                >
                  <Quote className="w-12 h-12 text-accent/50 mb-6" />

                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="w-5 h-5 fill-accent text-accent" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-text mb-8 leading-relaxed flex-grow">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-accent flex-shrink-0">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-text mb-1">{testimonial.name}</p>
                      <p className="text-text-dark">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <style>{`
          .testimonials-swiper .swiper-pagination-bullet {
            background: rgba(249, 115, 22, 0.5);
            width: 12px;
            height: 12px;
          }
          .testimonials-swiper .swiper-pagination-bullet-active {
            background: #F97316;
            width: 24px;
            border-radius: 6px;
          }
          .testimonials-swiper .swiper-button-next,
          .testimonials-swiper .swiper-button-prev {
            color: #F97316;
          }
          .testimonials-swiper .swiper-button-next:after,
          .testimonials-swiper .swiper-button-prev:after {
            font-size: 24px;
          }
        `}</style>
      </div>
    </section>
  )
}
