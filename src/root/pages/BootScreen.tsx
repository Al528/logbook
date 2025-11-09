import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function BootScreen() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="h-screen w-full bg-black text-white font-mono flex flex-col items-center justify-center text-center"
      onClick={() => navigate("/notes")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <p className="text-lg"> INISIALISASI LOGBOOK.EXE...</p>
      <motion.p
        className="text-sm mt-2 opacity-70 flicker"
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        TEKAN UNTUK LANJUT
      </motion.p>
    </motion.div>
  );
}
