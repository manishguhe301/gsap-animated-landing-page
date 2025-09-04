import { teamMembers } from '../../utils/constants'
import TeamMemberCard from './TeamMemberCard'

const Team = () => {
  return (
    <div className='py-20 flex flex-col'>
      <div className=' flex items-center gap-10'>
        <h1 className='rounded-md bg-[#B9FF66] text-4xl py-1 px-1 font-semibold'>Team</h1>
        <p className='text-lg leading-5'>Meet the skilled and experienced team behind our  <br />successful digital marketing strategies</p>
      </div>
      <div className="grid grid-cols-3 gap-10 mt-20">
        {
          teamMembers.map((member) => (
            <TeamMemberCard key={member.name} {...member} />
          ))
        }
      </div>
      <button
        className="mt-10 py-5 px-28 bg-black text-white rounded-xl cursor-pointer font-semibold leading-7 self-end"
      >
        See all team
      </button>
    </div>
  )
}

export default Team