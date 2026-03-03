import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useForm } from "@inertiajs/react";

import { styles } from "@/styles";
import { EarthCanvas } from "@/Components/Home/canvas";
import { SectionWrapper } from "@/hoc";
import { slideIn } from "@/utils/motion";

const Contact: React.FC = () => {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData(event.target.name as keyof typeof data, event.target.value);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    post(route("contact.send"), {
      onSuccess: () => {
        alert("تم إرسال الرسالة بنجاح!"); 
        reset();
      },
      onError: (errors) => {
        console.error("حدث خطأ:", errors);
      },
    });
  };

  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="xl:mt-12 flex xl:flex-row-reverse flex-col gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-none p-8 rounded-2xl text-right"
      >
        <p className={`${styles.sectionSubText} text-[#00F7FF]`}>لاستفساراتكم</p>
        <h3 className={`${styles.sectionHeadText} text-white`}>تواصلوا معنا</h3>

        <div ref={ref} className="w-full my-10">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group text-white">
              <label htmlFor="name">الاسم</label>
              <input
                type="text"
                name="name"
                id="name"
                className="p-3 rounded bg-gray-700 border-0 text-white w-full my-2 text-right"
                value={data.name}
                onChange={handleChange}
                required
                placeholder="الاسم"
              />
              {errors.name && <p className="text-red-500">{errors.name}</p>}
            </div>
            <div className="form-group text-white">
              <label htmlFor="email">البريد الالكتروني</label>
              <input
                type="email"
                name="email"
                id="email"
                className="p-3 rounded bg-gray-700 border-0 text-white w-full my-2 text-right"
                value={data.email}
                onChange={handleChange}
                required
                placeholder="البريد الالكتروني"
              />
              {errors.email && <p className="text-red-500">{errors.email}</p>}
            </div>
            <div className="form-group text-white">
              <label htmlFor="message">الرسالة</label>
              <textarea
                name="message"
                id="message"
                className="p-3 rounded bg-gray-700 border-0 text-white w-full my-2 text-right"
                value={data.message}
                onChange={handleChange}
                required
                placeholder="ماهي رسالتك"
              ></textarea>
              {errors.message && <p className="text-red-500">{errors.message}</p>}
            </div>
            <button
              className="text-[#fff] bg-gradient-to-r from-[#00F7FF] to-[#0094FF] px-3 py-2 rounded"
              type="submit"
              disabled={processing}
            >
              {processing ? "جار الارسال..." : "ارسال"}
            </button>
          </form>
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
