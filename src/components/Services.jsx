import { servicesData } from "../../utils/constants"
import ServicesCard from "./ServicesCard"

const Services = () => {
  return (
    <div className='py-8 sm:py-12 lg:py-16'>
      {/* Header Section */}
      <div className='flex flex-col sm:flex-row items-center gap-6 sm:gap-8 lg:gap-10 mb-12 sm:mb-16 lg:mb-20'>
        <h1 className='rounded-md bg-[#B9FF66] text-2xl sm:text-3xl lg:text-4xl py-1 px-2 sm:px-3 lg:px-4 font-semibold whitespace-nowrap'>
          Services
        </h1>
        <p className='text-base sm:text-lg leading-relaxed text-center sm:text-left w-full sm:w-3/4 lg:w-1/2'>
          At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-6 sm:gap-8 lg:gap-10">
        {servicesData.map((item) => (
          <ServicesCard key={`${item.text1}-${item.text2}`} {...item} />
        ))}
      </div>
    </div>
  )
}

export default Services