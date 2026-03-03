import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className='bg-gradient-to-r from-[#00F7FF] to-[#0094FF]'>
            <div className='mx-auto max-w-screen-xl px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-24'>
                <div className='text-center'>
                    <h2 className='text-3xl font-extrabold text-white sm:text-5xl'>
                        انطلق في رحلتك الابتكارية!
                    </h2>
                    <br />
                    <p className='mx-auto mt-4 max-w-sm text-white'>
                        هل أنت مستعد لتحدي قدراتك والمشاركة في هاكثون الهندسة العكسية؟ انضم إلينا وكن جزءًا من تجربة فريدة تجمع بين التحليل التقني والرؤية الاقتصادية لتطوير حلول صناعية قابلة للتصنيع المحلي!
                    </p>
                </div>

                <div className='mt-16 border-t text-white border-gray-100 pt-8 sm:flex sm:items-center sm:justify-between lg:mt-24'>
                    <div className='mt-8 flex justify-center items-center gap-6 sm:mt-0 lg:justify-end'>
                        <a href="mailto:m.incubateur.ufas1@gmail.com" className='text-center'>incubateur.ufas1@gmail.com</a>
                    </div>

                    <ul className='mt-8 flex justify-center items-center gap-6 sm:mt-0 lg:justify-end'>
                        <li>
                            <a
                                href='https://www.facebook.com/profile.php?id=100095220097398'
                                rel='noreferrer'
                                target='_blank'
                                className='transition hover:opacity-75'
                            >
                                <span className='sr-only'>Facebook</span>
                                <svg className='h-6 w-6' fill='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
                                    <path
                                        fillRule='evenodd'
                                        d='M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z'
                                        clipRule='evenodd'
                                    />
                                </svg>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
