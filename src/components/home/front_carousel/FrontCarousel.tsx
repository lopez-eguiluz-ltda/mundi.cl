import Autoplay from 'embla-carousel-autoplay'

import FrontCarouselItem from './FrontCarouselItem'
import { Carousel, CarouselContent } from '@components/common/ui/carousel'
import type { CarouselSlideType } from '@utils/types'

const FrontCarousel = ({ slides }: { slides: CarouselSlideType[] }) => {
  return (
    <section>
      <Carousel
        opts={{
          loop: true,
          active: true,
          duration: 60,
        }}
        plugins={[
          Autoplay({
            delay: 10000,
            stopOnInteraction: false,
            stopOnMouseEnter: false,
          }),
        ]}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <FrontCarouselItem item={slide} isFirst={index === 0} key={slide.header} />
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}

export default FrontCarousel
