import Reveal from './Reveal.jsx';


const getSpanClass = (index) => {
  switch (index) {
    case 0: return 'span-kolase-1'; 
    case 1: return 'span-kolase-2'; 
    case 2: return 'span-kolase-3'; 
    case 3: return 'span-kolase-4'; 
    case 4: return 'span-kolase-5-6'; 
    case 5: return 'span-kolase-5-6'; 
    default: return '';
  }
};

const LimbahSection = ({ sampahImages }) => (
  <Reveal once={false} variant="fade-up">
    <section className="relative z-10 bg-transparent py-2 text-[var(--text-primary)]">
      <div className="mx-auto w-full max-w-6xl px-2">
        <Reveal once={false} className="mb-8 text-center" variant="fade-up">
          <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            Contoh Limbah Rumah Tangga Sehari-hari
          </h2>
        </Reveal>
        <div className="colase-grid gap-2 m-0 p-0 justify-items-center">
          {sampahImages.map((image, index) => (
            <div
              key={index}
              className={`relative w-full group overflow-hidden rounded-lg ${getSpanClass(index)}`}
              style={{ margin: 0, padding: 0, display: 'block' }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                style={{
                  margin: 0,
                  padding: 0,
                  display: 'block',
                  boxShadow: '0 20px 80px 0 rgba(0,0,0,0.75), 0 4px 24px 0 rgba(0,0,0,0.45)'
                }}
              />
              <span
                className="absolute top-2 left-2 bg-black bg-opacity-70 text-white text-xs px-3 py-1 rounded transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{ pointerEvents: 'none' }}
              >
                {image.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Reveal>
);

export default LimbahSection;
