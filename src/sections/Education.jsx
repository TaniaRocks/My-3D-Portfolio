import GlowCard from '../components/GlowCard'
import TitleHeader from '../components/TitleHeader'
import { education } from '../constants'

const Education = () => {
  return (
    <section id='education' className='flex-center section-padding'>
        <div className='w-full h-full md:px-10 px-5'>
            <TitleHeader title="Learning never stops, neither do I"
            sub="🏫 My Education"/>

            <div className='lg-columns-3 md:columns-2 columns-1 mt-16'>
                {education.map((education, index) => (
            <GlowCard card={education} key={index} index={index}>
              <div className="flex items-center gap-3">
                <div>
                  <img src={education.imgPath} alt="" />
                </div>
                <div>
                  <p className="font-bold">{education.name}</p>
                  <p className="text-white-50">{education.mentions}</p>
                </div>
              </div>
            </GlowCard>
          ))}
            </div>
        </div>
    </section>
  )
}

export default Education
