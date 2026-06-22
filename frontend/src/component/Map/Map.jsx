import React from "react";
import "./Map.css";
import Title from "../Title";
import { motion } from "framer-motion";

const Map = () => {
  return (
    <div className=" my- bg-gradient-to-b from-black to-black">
      <motion.div
        className="text-center text-3xl"
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="text-center py-8 text-3xl border-t-2 border-red-700 mt-5">
          <Title text1={"Surat"} text2={"Call Girls"} />
        </div>

        <motion.div
          className="responsive-map"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122667.57791484728!2d72.78678948194566!3d21.151909633462676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e1!3m2!1sen!2sin!4v1782135250147!5m2!1sen!2sin"
            width="600"
            height="450"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Map;
