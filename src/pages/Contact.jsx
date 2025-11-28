import React, { useState } from 'react';
import { FaEnvelope, FaComments, FaUniversity, FaLeaf, FaInstagram, FaTiktok, FaYoutube, FaTwitter, FaSeedling, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Contact() {
  const [faqOpen, setFaqOpen] = useState([false, false, false]);
  const toggleFaq = idx => {
    setFaqOpen(faqOpen => faqOpen.map((open, i) => i === idx ? !open : open));
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <div className="bg-[#e6f7ee] min-h-screen pb-10">
      {/* Hero Section */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full py-14 flex flex-col items-center justify-center bg-gradient-to-b from-[#e6f7ee] to-[#b2e5c7]">
        <h1 className="text-4xl font-bold text-green-700 mb-4 flex items-center justify-center">
          <FaEnvelope className="inline-block align-middle mr-3 text-green-600" size={40} /> Hubungi HomEco
        </h1>
        <p className="text-lg text-green-900 max-w-xl text-center">
          Kami terbuka untuk pertanyaan, saran konten, dan kolaborasi seputar edukasi lingkungan.
        </p>
      </motion.section>

      {/* Contact Options Section */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto my-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Email Card */}
        <div className="bg-green-100 rounded-xl shadow p-6 flex flex-col items-center">
          <FaEnvelope className="text-green-700 mb-2" size={32} />
          <h2 className="font-bold text-green-700 mb-1">Email</h2>
          <p className="text-green-900 text-center mb-2">Untuk pertanyaan atau masukan seputar konten HomEco, hubungi kami melalui:</p>
          <a href="mailto:support@homeco.com" className="text-green-800 font-semibold mb-3">support@homeco.com</a>
        </div>
        {/* Chat Card */}
        <div className="bg-blue-100 rounded-xl shadow p-6 flex flex-col items-center">
          <FaComments className="text-blue-700 mb-2" size={32} />
          <h2 className="font-bold text-blue-700 mb-1">Chat</h2>
          <p className="text-blue-900 text-center mb-2">Hubungi kami secara langsung untuk respon cepat.</p>
          <span className="text-blue-800 font-semibold mb-3">+62 8223-8659-921</span>
        </div>
        {/* Institutional Card */}
        <div className="bg-yellow-100 rounded-xl shadow p-6 flex flex-col items-center">
          <FaUniversity className="text-yellow-700 mb-2" size={32} />
          <h2 className="font-bold text-yellow-700 mb-1">Dikembangkan Oleh</h2>
          <p className="text-yellow-900 text-center">HomEco dikembangkan oleh tim Mahasiswa yang peduli pada isu lingkungan dan edukasi publik.</p>
        </div>
      </motion.section>

      {/* Contact Form Section */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-5xl mx-auto my-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left: Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center"><FaSeedling className="mr-2 text-green-500" size={24} />Kirim Pesan Langsung</h2>
          <p className="text-green-900 text-sm mb-4">Isi form di bawah untuk menghubungi kami.</p>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Nama Lengkap" className="border rounded px-4 py-2" />
            <input type="email" placeholder="Email" className="border rounded px-4 py-2" />
            <textarea placeholder="Pesan" rows={4} className="border rounded px-4 py-2" />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded font-semibold">Kirim Pesan</button>
          </form>
        </div>
        {/* Right: Illustration */}
        <div className="flex justify-center items-center">
          <div className="bg-green-100 rounded-full p-8 flex flex-col items-center">
            <img src="/logo.png" alt="Logo HomEco" className="mb-2 w-40 h-40" />
          </div>
        </div>
      </motion.section>

      {/* Mini FAQ */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto my-10">
        <h2 className="text-xl font-semibold text-green-700 mb-4 flex items-center"><FaLeaf className="mr-2 text-green-500" size={20} />FAQ</h2>
        <div className="space-y-4">
          {/* FAQ 1 */}
          <div className="bg-white rounded shadow p-4">
            <button className="w-full flex justify-between items-center text-green-700 font-semibold" onClick={() => toggleFaq(0)}>
              <span>Apakah HomEco menerima saran konten?</span>
              {faqOpen[0] ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {faqOpen[0] && <div className="mt-2 text-green-900 text-sm">Ya, HomEco terbuka untuk saran konten dan topik edukasi baru.</div>}
          </div>
          {/* FAQ 2 */}
          <div className="bg-white rounded shadow p-4">
            <button className="w-full flex justify-between items-center text-green-700 font-semibold" onClick={() => toggleFaq(1)}>
              <span>Apakah HomEco organisasi resmi?</span>
              {faqOpen[1] ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {faqOpen[1] && <div className="mt-2 text-green-900 text-sm">HomEco adalah platform edukasi yang dikembangkan oleh tim independen / mahasiswa.</div>}
          </div>
          {/* FAQ 3 */}
          <div className="bg-white rounded shadow p-4">
            <button className="w-full flex justify-between items-center text-green-700 font-semibold" onClick={() => toggleFaq(2)}>
              <span>Bagaimana cara berkontribusi?</span>
              {faqOpen[2] ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {faqOpen[2] && <div className="mt-2 text-green-900 text-sm">Anda dapat menghubungi kami melalui email atau form kontak.</div>}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
