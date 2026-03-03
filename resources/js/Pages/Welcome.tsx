import { BrowserRouter } from "react-router-dom";
import { About, Experience, Hero, Navbar, Works, StarsCanvas, Feedbacks, Footer, Contact,Tech } from '@/Components/Home';
import HomeLayout from "@/Layouts/HomeLayout";
import { Head } from "@inertiajs/react";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Head title="Home" />

      <div className="app-container">
        <HomeLayout>
          <div className="relative z-0 bg-[#00040F]">
            <div>
              <div className="relative">
                <StarsCanvas />
                {/*<div className="w-96 h-96 absolute bg-[#0061FF] rounded-full blur-[200px] -top-32 -left-32"></div>*/}
                <Hero />
              </div>
            </div>
            <About />
            <Experience />
            
            <Tech />
            <Feedbacks />
            <div className="relative">
              <StarsCanvas />
              <Contact />
            </div>
          </div>
        </HomeLayout>
      </div>
    </BrowserRouter>
  );
}

export default App;
