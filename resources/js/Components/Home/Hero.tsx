import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '@/Components/styles';
import { ComputersCanvas } from './canvas';
import { main, right_arrow } from '@/assets';
import { Link } from '@inertiajs/react';
const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen mx-auto" dir="rtl">
  <div
    className={`absolute inset-0 top-[120px] sm:mt-[10rem] lg:mt-0 md:top-0 max-w-7xl mx-auto sm:px-16 px-6 flex flex-row justify-between sm:flex-nowrap flex-wrap items-center gap-5`}
  >
    <div className='flex flex-row'>
      <div className='flex flex-col justify-center items-center mt-5 ml-5'>
        <div className='w-5 h-5 rounded-full bg-[#1856BA]' />
        <div className='w-1 sm:h-80 h-40 bg-gradient-to-b from-[#1856BA] to-[#BDCBFE]' />
      </div>

      <div className='xl:mt-[2rem]'>
        <h1 className={`font-black text-white lg:text-[50px] sm:text-[40px] xs:text-[30px] text-[40px] lg:leading-[98px] mt-2 sm:max-w-2xl w-full text-right`}>
          هاكثون الذكاء الاصطناعي في <span className='text-[#00F7FF]'>خدمة المجتمع</span>
        </h1>
        <p className={`text-[#fff] w-60 md:w-full font-medium lg:text-[22px] opacity-70 sm:text-[16px]  lg:leading-[40px] mt-2 text-right`}>
          ابتكار حلول ريادية باستعمال الذكاء الاصطناعي لخدمة المجتمع <br className='sm:block hidden' /> الطبعة الأولى حضوري 26-27 فيفري 2025
        </p>
        <div className='mt-10 flex flex-row'>
          <a href='https://docs.google.com/forms/d/e/1FAIpQLSdFnzdCogUZq__MMmXS8_-rRkOOyp9DQQhZw1RT0V9UVs77_A/viewform' className='flex justify-center items-center gap-2 py-3 px-6 border-2 border-[#1856BA] hover:bg-[#1856BA] transition hover:text-white rounded-xl text-white font-bold'>
            انطلق في رحلتك الابتكارية!
            <div className="bg-white p-2 w-8 rounded-full">
              <img src={right_arrow} alt="right_arrow" className='w-4' />
            </div>
          </a>
        </div>
      </div>
    </div>
    <div className="flex justify-center items-center w-full xl:w-96 lg:w-80 ">
      <img src={main} alt="main image" className="w-full" />
    </div>
  </div>
</section>
  );
};

export default Hero;
