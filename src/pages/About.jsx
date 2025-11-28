import React from 'react';
import { FaLeaf, FaGlobeAsia, FaBullseye, FaWater, FaChartBar, FaUsers, FaTint, FaBolt, FaSeedling, FaLightbulb, FaWrench, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function About() {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <div className="bg-[#e6f7ee] min-h-screen pb-10">
      {/* Hero Section */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full py-16 flex flex-col items-center justify-center bg-gradient-to-b from-[#e6f7ee] to-[#b2e5c7]">
        <h1 className="text-4xl font-bold text-green-700 mb-4 flex items-center justify-center">
          <img src="/logo.png" alt="Logo HomEco" className="inline-block align-middle mr-3 w-20 h-20" /> Tentang HomEco
        </h1>
        <p className="text-lg text-green-900 max-w-xl text-center">
          Panduan sederhana untuk memahami dan mengelola limbah rumah tangga dengan cara yang lebih bijak.
        </p>
      </motion.section>

      {/* Section 1: What is HomEco? */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto my-10">
        <div className="flex items-center bg-white rounded-xl shadow-md p-6">
          <FaLeaf className="inline-block align-middle mr-3 text-green-600" size={32} />
          <div className="ml-4">
            <h2 className="text-2xl font-semibold text-green-700 mb-2">Apa itu HomEco?</h2>
            <p className="text-green-900">HomEco adalah platform edukasi yang membantu masyarakat memahami jenis-jenis limbah rumah tangga dan langkah penanganannya. Dibuat untuk memberikan panduan yang mudah dipahami, visual, dan langsung bisa dipraktikkan.</p>
          </div>
        </div>
      </motion.section>

      {/* Section 2: Why HomEco Exists? */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto my-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-6 text-center">Mengapa HomEco Dibuat?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-start">
            <FaLeaf className="inline-block align-middle mr-2 text-green-600" size={28} />
            <h3 className="font-bold text-green-700 mt-2 mb-1">Kurang Pengetahuan</h3>
            <p className="text-green-900">Banyak orang masih bingung memilah dan mengelola limbah.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-start">
            <FaGlobeAsia className="inline-block align-middle mr-2 text-green-600" size={28} />
            <h3 className="font-bold text-green-700 mt-2 mb-1">Dampak Lingkungan</h3>
            <p className="text-green-900">Kesalahan pengelolaan sampah berdampak pada kesehatan dan ekosistem.</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-start">
            <FaBullseye className="inline-block align-middle mr-2 text-green-600" size={28} />
            <h3 className="font-bold text-green-700 mt-2 mb-1">Panduan Praktis Dibutuhkan</h3>
            <p className="text-green-900">Butuh sumber yang ringkas dan relevan untuk kehidupan sehari-hari.</p>
          </div>
        </div>
      </motion.section>

      {/* Section 3: Main Focus */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto my-10">
        <div className="bg-green-50 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-green-700 mb-4 flex items-center"><FaBullseye className="inline-block align-middle mr-2 text-green-600" size={28} /> Fokus Utama HomEco</h2>
          <p className="text-green-900 mb-6">HomEco berfokus pada edukasi 3 kategori limbah rumah tangga komplet dengan langkah penanganannya.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
              <FaTint className="mb-2 text-blue-500" size={32} />
              <h3 className="font-bold text-green-700 mb-1">Organik</h3>
              <p className="text-green-900 text-center">Contoh + cara mengolah (misalnya kompos).</p>
            </div>
            <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
              <FaBolt className="mb-2 text-yellow-500" size={32} />
              <h3 className="font-bold text-green-700 mb-1">Anorganik</h3>
              <p className="text-green-900 text-center">Contoh + cara memilah & mendaur ulang.</p>
            </div>
            <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
              <FaSeedling className="mb-2 text-green-500" size={32} />
              <h3 className="font-bold text-green-700 mb-1">B3</h3>
              <p className="text-green-900 text-center">Cara penyimpanan & pembuangan yang aman.</p>
            </div>
          </div>
          <div className="text-green-800 text-sm mt-2 italic flex items-center"><FaWrench className="mr-2 text-gray-600" size={18} />Tiap kategori dilengkapi langkah-langkah jelas seperti memilah, mengolah, menyimpan, dan mengurangi dari sumbernya.</div>
        </div>
      </motion.section>

      {/* Section 4: Additional Features */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto my-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex justify-center">
          <FaWater className="inline-block align-middle mr-2 text-green-600" size={40} />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center"><FaLightbulb className="mr-2 text-yellow-500" size={24} />Pengelolaan Sumber Daya</h2>
          <ul className="list-none pl-0 mb-2">
            <li className="flex items-center mb-1"><FaTint className="mr-2 text-blue-500" size={18} />Penghematan air</li>
            <li className="flex items-center mb-1"><FaBolt className="mr-2 text-yellow-500" size={18} />Penghematan energi</li>
            <li className="flex items-center mb-1"><FaSeedling className="mr-2 text-green-500" size={18} />Cara mengurangi emisi rumah tangga</li>
          </ul>
          <div className="text-green-800 text-sm mt-2 italic flex items-center"><FaLeaf className="mr-2 text-green-500" size={16} />Bagian ini mendukung edukasi limbah dengan tips gaya hidup ramah lingkungan.</div>
        </div>
      </motion.section>

      {/* Section 5: Environmental Context */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-4xl mx-auto my-8">
        <div className="bg-yellow-50 rounded-xl shadow p-4 flex items-center">
          <FaChartBar className="inline-block align-middle mr-2 text-green-600" size={24} />
          <div className="ml-3">
            <h2 className="text-lg font-semibold text-green-700 mb-1">Isu dan Statistik Lingkungan</h2>
            <p className="text-green-900 text-sm">Disajikan sebagai pengantar dan konteks sederhana agar pengguna memahami pentingnya edukasi limbah.</p>
          </div>
        </div>
      </motion.section>

      {/* Section 6: Our Mission */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto my-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-6 text-center flex items-center justify-center"><FaStar className="mr-2 text-yellow-500" size={24} />Misi HomEco</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
            <FaLeaf className="inline-block align-middle mr-2 text-green-600" size={28} />
            <p className="text-green-900 text-center mt-2">Memberikan edukasi yang sederhana</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
            <FaLeaf className="inline-block align-middle mr-2 text-green-600" size={28} />
            <p className="text-green-900 text-center mt-2">Membantu masyarakat memilah & mengelola sampah</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
            <FaLeaf className="inline-block align-middle mr-2 text-green-600" size={28} />
            <p className="text-green-900 text-center mt-2">Mendorong kebiasaan ramah lingkungan</p>
          </div>
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center">
            <FaLeaf className="inline-block align-middle mr-2 text-green-600" size={28} />
            <p className="text-green-900 text-center mt-2">Menyediakan panduan praktis yang mudah diterapkan</p>
          </div>
        </div>
      </motion.section>

      {/* Section 7: Team / Credits */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto my-10">
        <div className="bg-white rounded-xl shadow p-6 flex items-center">
          <FaUsers className="inline-block align-middle mr-2 text-green-600" size={32} />
          <div className="ml-4">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Tentang Tim</h2>
            <p className="text-green-900">HomEco dikembangkan oleh tim Mahasiswa yang peduli pada lingkungan dan ingin membuat edukasi ramah lingkungan dapat diakses oleh semua orang.</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
