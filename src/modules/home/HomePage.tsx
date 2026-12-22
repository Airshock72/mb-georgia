import GoldLine from 'src/core/components/GoldLine'
import BookingSection from 'src/modules/home/sections/BookingSection'
import HeroSection from 'src/modules/home/sections/HeroSection'
import HouseSection from 'src/modules/home/sections/HouseSection'
import LaserSection from 'src/modules/home/sections/LaserSection'
import ReviewsSection from 'src/modules/home/sections/ReviewsSection'
import ServicesSection from 'src/modules/home/sections/ServicesSection'
import VisitSection from 'src/modules/home/sections/VisitSection'

const Gap = () => <div data-line-gap className='h-32 lg:h-56' />

const HomePage = () => (
  <div className='relative overflow-x-clip'>
    <HeroSection />
    <Gap />
    <ServicesSection />
    <Gap />
    <LaserSection />
    <Gap />
    <HouseSection />
    <Gap />
    <ReviewsSection />
    <Gap />
    <BookingSection />
    <Gap />
    <VisitSection />
    <GoldLine />
  </div>
)

export default HomePage
