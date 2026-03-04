import React, {useState, useRef} from 'react'
import play from '../../../assets/icons/play.svg'
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import demo from '../../../assets/demo/fitme-stylist-FINALIZED.mp4'
// import demo from '../../../assets/demo/demo.mp4'
import thumbnail from '../../../assets/demo/thumb.jpg'

const Demo = ({setShowForm}) => {
  const navigate = useNavigate();

    const [isPlaying, setIsPlaying] = useState(false);
      const [isStarted, setIsStarted] = useState(false);
      const videoRef = useRef(null);
  
      const handlePlayClick = () => {
          videoRef.current.play();
      };

  return (
    <section className='w-[92%] m-auto my-[100px]'>
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          viewport={{ once: true }}
          className='poppins-semibold text-center text-black text-[30px] sm:text-[32px] mb-2'>
          {/* Watch Your <span className='text-[#E35D49]'>Wardrobe</span> Transform with the <br/>Power of <span className='text-[#E35D49]'>AI</span> */}
          Watch How FitMe Transforms Your Wardrobe
          </motion.h2>
         <motion.p 
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          viewport={{ once: true }}

         className='poppins-medium text-center text-[#333333CC] text-[16px] sm:text-[18px] w-full sm:w-[59%] m-auto mt-3'>From casual days to special events, discover how AI turns your everyday pieces into runway-ready outfits.</motion.p>
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          viewport={{ once: true }}
          className='flex justify-center items-center gap-6 mt-[24px] mb-[44px]'>
          <button onClick={() => navigate('/features')} className='poppins-medium cursor-pointer text-[#E35D49] text-sm sm:text-base rounded-[8px] px-5 py-[9px] border border-[#E35D49]'>Explore More Features</button>
          <button onClick={() => setShowForm(true)} className='poppins-medium cursor-pointer text-white bg-[#E35D49] text-sm sm:text-base rounded-[8px] px-5 py-[10px]'>Join the Waitlist</button>
        </motion.div>
        <motion.div 
           initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          viewport={{ once: true }}
          
        className='relative flex justify-center'>
          {/* <img className='w-full shadow-[0px_4px_24px_0px_#00000050]' src={bgblur} alt="media" /> */}
          
          <video
          ref={videoRef}
          className="w-full sm:w-[76%] shadow-[0px_2px_20px_0px_#00000020] rounded-[8px] h-full relative"
          controls
          onPlay={() => {
            setIsPlaying(true);
            setIsStarted(true); // Mark that it has started
          }}
          onPause={() => setIsPlaying(false)}
        >
          <source src={demo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {!isStarted && !isPlaying  && (
          <>
          {/* <div className='w-full bg-[#33333330] backdrop-blur-md absolute top-0 z-8 h-full'></div> */}
          <img className='w-full sm:w-[76%] h-full rounded-[8px] absolute top-0' src={thumbnail} alt="thumbnail" />
          <button
          onClick={handlePlayClick}
          className="absolute top-[33%] !z-10 left-[36%] flex gap-3 items-center sm:top-[40%] sm:left-[45%]"
          >
                {/* <h2 className='poppins-bold text-[28px] text-[#333] text-right capitalize'>check out fitme festures</h2> */}
                <img
                  className="bg-white p-[1px] sm:p-1 cursor-pointer rounded-full w-[70%] !sm:w-full"
                  src={play}
                  title='play'
                  alt="Play"
                />
                {/* <h2 className='poppins-bold text-[28px] text-[#333] text-left capitalize'>Transform your wardrobe</h2> */}
              </button>
              </>
              )}
        </motion.div>
           
    </section>
  )
}

export default Demo