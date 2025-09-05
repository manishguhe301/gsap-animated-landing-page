import { servicesData } from "../../utils/constants"
import ServicesCard from "./ServicesCard"

const Services = () => {
  return (
    <div className='max-sm:py-12'>
      <div className=' flex items-center gap-10 max-sm:flex-col items-center'>
        <h1 className='rounded-md bg-[#B9FF66] text-4xl py-1 px-1 font-semibold'>Services</h1>
        <p className='text-lg leading-5 max-sm:text-center w-1/2 max-md:w-1/2 max-sm:w-full'>At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
      </div>
      <div className="grid grid-cols-2 w-full gap-10 pt-20 max-md:grid-cols-1">
        {servicesData.map((item) => (
          <ServicesCard key={`${item.text1}-${item.text2}`} {...item} />
        ))}
      </div>
    </div>
  )
}

export default Services