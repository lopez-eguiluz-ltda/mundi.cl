import { CarouselItem } from '@components/common/ui/carousel'

const ServiceTitle = ({ title }: { title: string }) => {
  return (
    <CarouselItem className="flex basis-1/3 items-center justify-center p-0">
      <p className="text-base font-light text-white sm:text-2xl md:text-4xl lg:text-6xl">{title}</p>
    </CarouselItem>
  )
}

export default ServiceTitle
