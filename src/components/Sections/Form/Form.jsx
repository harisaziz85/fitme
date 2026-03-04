import React, {useState} from 'react'
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import emailjs from "emailjs-com";

const Form = ( { showForm, setShowForm } ) => {
    const [firstName, setFirstName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false)

     // send data to email
        const handleSendResults = (e) => {
          e.preventDefault();
          setIsLoading(true);
        const templateParams = {
          name: firstName,        // collect from form inputs
          email: email,
          address: address,
          phone: phone,
          message: message,
        };
       emailjs
        .send(
          "service_2dte3zr",   // service ID
          "template_2z6c19r",  // template ID 
          templateParams,
          "r_t6C143iUq-yvzba"  // public key
        )
        .then(() => {
          alert("Form submitted successfully! We will reach you soon.");
          setIsLoading(false);
          setFirstName('');
          setEmail('');
          setAddress('');
          setMessage('');
          setPhone('');
        })
        .catch((err) => {
          console.error("FAILED...", err);
          setIsLoading(false);
          alert("Something went wrong!");
        });
          setIsLoading(false);
          setShowForm(false)
      };

  return (
    <section className='w-[92%] sm:w-[75%] m-auto bg-white my-2 rounded-[12px] overflow-y-hidden p-4 sm:p-5'>
        <motion.h2 
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          viewport={{ once: true }}
        className='poppins-semibold text-center text-[#E35D49] text-[16px] sm:text-[20px]'>Get In Touch</motion.h2>
      <div className='flex justify-end w-full'>
        {showForm && (
          <X onClick={() => setShowForm(false)} className='w-6 h-6 cursor-pointer mt-[-2rem]' />
        )}
        </div>
        <motion.h2 
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          viewport={{ once: true }}
        className='poppins-medium text-center text-[#333] text-[22px] sm:text-[32px]'>Ready to sign up? Join our waitlist!</motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 180 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          viewport={{ once: true }}
        className='border border-[#E3EBFC] shadow-[0px_0px_10px_0px_#E3EBFC] p-6 mt-8 w-[100%] m-auto rounded-[6px]'>
             <form className="space-y-4">
              <div className='block sm:flex items-center gap-4'>
                <div className='w-full'>
                <label htmlFor="name" className="text-sm poppins-medium text-[#333] pb-2">Full Name</label>
                <div className='mt-2 mb-3 border-[2px] flex gap-2 items-center border-[#DADDE2] bg-[#FAFAFC] rounded-[8px] py-3 px-4 w-full'>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.3346 14C13.3346 13.0696 13.3346 12.6044 13.2198 12.2259C12.9613 11.3736 12.2943 10.7067 11.4421 10.4482C11.0635 10.3333 10.5983 10.3333 9.66797 10.3333H6.33464C5.40426 10.3333 4.93907 10.3333 4.56054 10.4482C3.70827 10.7067 3.04133 11.3736 2.7828 12.2259C2.66797 12.6044 2.66797 13.0696 2.66797 14M11.0013 5C11.0013 6.65685 9.65816 8 8.0013 8C6.34445 8 5.0013 6.65685 5.0013 5C5.0013 3.34315 6.34445 2 8.0013 2C9.65816 2 11.0013 3.34315 11.0013 5Z" stroke="#67778E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                    <input 
                    value={firstName} onChange={(e) => setFirstName(e.target.value)}
                    type="text" 
                    placeholder="Enter your full name" 
                    id='name'
                    className="w-full poppins-regular border-none outline-none text-[#333] placeholder:text-[#9ba2ac] text-sm"
                    />
                </div>
                </div>
              </div>
                {/* Email */}
                <div className='block sm:flex gap-4'>
                  <div className='w-full sm:w-[50%]'>
                <label htmlFor="email" className="text-sm poppins-medium text-[#333] pb-2">Email Address</label>
                <div className='mt-2 mb-3 border-[2px] flex gap-2 items-center border-[#DADDE2] bg-[#FAFAFC] rounded-[8px] py-3 px-4 w-full'>
                  <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.75 2.97217L6.76511 6.29039C7.03267 6.43795 7.35622 6.43795 7.62378 6.29039L13.6389 2.97217" stroke="#67778E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2.52951 10.9722L11.8628 10.9722C12.8447 10.9722 13.6406 10.1762 13.6406 9.19439L13.6406 2.52772C13.6406 1.54588 12.8447 0.749947 11.8628 0.749947L2.52951 0.749947C1.54767 0.749947 0.751736 1.54588 0.751736 2.52772L0.751736 9.19439C0.751736 10.1762 1.54767 10.9722 2.52951 10.9722Z" stroke="#67778E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                    <input 
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    type="email" 
                    id='email'
                    placeholder="your.email@example.com" 
                    className="w-full poppins-regular border-none outline-none text-[#333] placeholder:text-[#9ba2ac] text-sm"
                    />
                </div>
                </div>
                  <div className='w-full sm:w-[50%]'>
                    {/* Phone */}
                    <label htmlFor="pho" className="text-sm poppins-medium text-[#333] pb-2">Phone</label>
                    <div className='mt-2 mb-3 border-[2px] flex gap-2 items-center border-[#DADDE2] bg-[#FAFAFC] rounded-[8px] py-3 px-4 w-full'>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13.3318 6.66667V2M9.99844 6.66667V2M6.81646 9.24205C6.01541 8.44099 5.38288 7.53523 4.91888 6.56882C4.87897 6.48569 4.85902 6.44413 4.84368 6.39154C4.7892 6.20463 4.82834 5.97513 4.94168 5.81684C4.97357 5.7723 5.01168 5.7342 5.08788 5.65799C5.32095 5.42492 5.43749 5.30838 5.51368 5.1912C5.80101 4.74927 5.80101 4.17955 5.51368 3.73762C5.43749 3.62044 5.32095 3.5039 5.08788 3.27083L4.95797 3.14092C4.60367 2.78662 4.42653 2.60947 4.23627 2.51324C3.8579 2.32186 3.41106 2.32186 3.03268 2.51324C2.84243 2.60947 2.66528 2.78662 2.31099 3.14092L2.2059 3.24601C1.85281 3.59909 1.67627 3.77563 1.54144 4.01565C1.39183 4.28199 1.28425 4.69565 1.28516 5.00113C1.28598 5.27643 1.33938 5.46458 1.44619 5.84087C2.02017 7.86314 3.10315 9.77138 4.69514 11.3634C6.28712 12.9554 8.19537 14.0383 10.2176 14.6123C10.5939 14.7191 10.7821 14.7725 11.0574 14.7733C11.3629 14.7743 11.7765 14.6667 12.0429 14.5171C12.2829 14.3822 12.4594 14.2057 12.8125 13.8526L12.9176 13.7475C13.2719 13.3932 13.449 13.2161 13.5453 13.0258C13.7366 12.6474 13.7366 12.2006 13.5453 11.8222C13.449 11.632 13.2719 11.4548 12.9176 11.1005L12.7877 10.9706C12.5546 10.7376 12.4381 10.621 12.3209 10.5448C11.879 10.2575 11.3092 10.2575 10.8673 10.5448C10.7501 10.621 10.6336 10.7376 10.4005 10.9706C10.3243 11.0468 10.2862 11.0849 10.2417 11.1168C10.0834 11.2302 9.85387 11.2693 9.66697 11.2148C9.61438 11.1995 9.57281 11.1795 9.48968 11.1396C8.52327 10.6756 7.61751 10.0431 6.81646 9.24205Z" stroke="#67778E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                        <input 
                        value={phone} onChange={(e) => setPhone(e.target.value)}
                        type="text" 
                        id='pho'
                        placeholder="+XX-XXX-XXX-XXX" 
                        className="w-full poppins-regular border-none outline-none text-[#333] placeholder:text-[#9ba2ac] text-sm"
                        />
                    </div>
                  </div>
                </div>       
                    {/* address */}
                  <div className='w-full'>
                    <label htmlFor="country" className="text-sm poppins-medium text-[#333] pb-2">Country</label>
                    <div className='mt-2 mb-3 border-[2px] flex gap-2 items-center border-[#DADDE2] bg-[#FAFAFC] rounded-[8px] py-3 px-4 w-full'>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 14V9.06666C6 8.69329 6 8.5066 6.07266 8.364C6.13658 8.23855 6.23857 8.13657 6.36401 8.07265C6.50661 7.99999 6.6933 7.99999 7.06667 7.99999H8.93333C9.3067 7.99999 9.49339 7.99999 9.63599 8.07265C9.76144 8.13657 9.86342 8.23855 9.92734 8.364C10 8.5066 10 8.69329 10 9.06666V14M7.34513 1.84267L2.82359 5.35942C2.52135 5.5945 2.37022 5.71204 2.26135 5.85924C2.16491 5.98963 2.09307 6.13652 2.04935 6.2927C2 6.46901 2 6.66046 2 7.04337V11.8667C2 12.6134 2 12.9868 2.14532 13.272C2.27316 13.5229 2.47713 13.7268 2.72801 13.8547C3.01323 14 3.3866 14 4.13333 14H11.8667C12.6134 14 12.9868 14 13.272 13.8547C13.5229 13.7268 13.7268 13.5229 13.8547 13.272C14 12.9868 14 12.6134 14 11.8667V7.04337C14 6.66046 14 6.46901 13.9506 6.2927C13.9069 6.13652 13.8351 5.98963 13.7386 5.85924C13.6298 5.71204 13.4787 5.5945 13.1764 5.35942L8.65487 1.84267C8.42065 1.6605 8.30354 1.56941 8.17423 1.5344C8.06013 1.50351 7.93987 1.50351 7.82577 1.5344C7.69646 1.56941 7.57935 1.6605 7.34513 1.84267Z" stroke="#67778E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                        <input 
                        value={address} onChange={(e) => setAddress(e.target.value)}
                        type="text" 
                        placeholder="Your country" 
                        id='country'
                        className="w-full poppins-regular border-none outline-none text-[#333] placeholder:text-[#9ba2ac] text-sm"
                        />
                    </div>
                  </div>
                
                <label htmlFor="msg" className="text-sm poppins-medium text-[#333] pb-2">Your Message</label>
                <div className='mt-2 mb-3 border-[2px] flex gap-2 items-center border-[#DADDE2] bg-[#FAFAFC] rounded-[8px] py-3 px-4 w-full'>
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)}
                    type="text" rows={4} 
                    placeholder="Type here..." 
                    id="msg"
                    className="w-full poppins-regular border-none outline-none text-[#333] placeholder:text-[#9ba2ac] text-sm"></textarea>
                </div>
                <div className='flex justify-center'>
                  <button 
                  type="submit"
                  disabled={!firstName || !email || !phone}
                  onClick={(e) => handleSendResults(e)}
                  className="w-full mb-1 bg-[#E35D49] hover:bg-[#de4b35] flex justify-center text-white cursor-pointer py-2 rounded-[12px] poppins-medium text-lg transition-all duration-300 ease-in-out mt-2 hover:shadow-2xl disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Submitting...' : 'Submit Form'}
                  </button>
                </div>
            </form>
        </motion.div>
    </section>
  )
}

export default Form