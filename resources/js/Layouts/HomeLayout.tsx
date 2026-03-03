import ApplicationLogo from '@/Components/ApplicationLogo';
import { Footer, Navbar } from '@/Components/Home';
import { PropsWithChildren } from 'react';

export default function HomeLayout({ children }: PropsWithChildren) {
    return (
        <div>
            <Navbar />
            {children}
            <Footer />
        </div>
    );
}