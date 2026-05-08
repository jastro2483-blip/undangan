export default function WeddingInvitation() {
  const guestName = "Tamu Undangan";

  return (
    <div className="bg-slate-950 text-white overflow-x-hidden font-serif scroll-smooth">
      <section
        className="min-h-screen relative flex flex-col items-center justify-center text-center px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(2,6,23,0.75), rgba(15,23,42,0.88)), url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-4xl">
          <p className="uppercase tracking-[0.5em] text-blue-200 text-sm md:text-base mb-6">
            The Wedding Of
          </p>

          <h1 className="text-5xl md:text-8xl font-bold leading-tight drop-shadow-2xl">
            Candra Usta
          </h1>

          <h2 className="text-5xl md:text-8xl font-bold mb-6 drop-shadow-2xl">
            Riyandoko
          </h2>

          <div className="text-3xl md:text-5xl mb-6 text-blue-200">&</div>

          <h3 className="text-4xl md:text-7xl font-semibold mb-10">
            Siti Nur Aini
          </h3>

          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 max-w-xl mx-auto shadow-2xl">
            <p className="text-blue-100 mb-2">Kepada Yth.</p>
            <p className="text-2xl font-semibold">{guestName}</p>
          </div>

          <a
            href="#home"
            className="inline-block mt-10 bg-blue-600 hover:bg-blue-500 transition-all duration-300 px-10 py-4 rounded-full text-lg font-semibold shadow-2xl"
          >
            Buka Undangan
          </a>
        </div>
      </section>

      <section id="home" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-blue-300 tracking-[0.3em] uppercase mb-4">
            Assalamu'alaikum Wr. Wb.
          </p>

          <h2 className="text-5xl font-bold mb-8">Mempelai</h2>

          <p className="text-blue-100 leading-relaxed max-w-3xl mx-auto text-lg">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
            menyelenggarakan acara pernikahan putra-putri kami.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-[2rem] p-10 text-center shadow-2xl hover:scale-[1.02] transition-all duration-500">
            <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-8 border-4 border-blue-300 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
                alt="Mempelai Pria"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-4xl font-bold mb-4 text-blue-200">
              Candra Usta Riyandoko
            </h3>

            <p className="text-blue-100 text-lg leading-relaxed">
              Putra dari Bapak Suyitno & Ibu Eni Kusrini
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-[2rem] p-10 text-center shadow-2xl hover:scale-[1.02] transition-all duration-500">
            <div className="w-40 h-40 rounded-full overflow-hidden mx-auto mb-8 border-4 border-blue-300 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
                alt="Mempelai Wanita"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-4xl font-bold mb-4 text-blue-200">
              Siti Nur Aini
            </h3>

            <p className="text-blue-100 text-lg leading-relaxed">
              Putri dari Bapak Suprayitno & Ibu Suhartatik
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-blue-950 to-slate-950 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Detail Acara</h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white text-slate-900 rounded-[2rem] p-10 shadow-2xl">
              <h3 className="text-4xl font-bold text-blue-900 mb-8">
                Akad Nikah
              </h3>

              <div className="space-y-4 text-xl">
                <p>Jumat, 05 Juni 2026</p>
                <p>Pukul 16:00 WIB</p>
              </div>
            </div>

            <div className="bg-white text-slate-900 rounded-[2rem] p-10 shadow-2xl">
              <h3 className="text-4xl font-bold text-blue-900 mb-8">
                Resepsi
              </h3>

              <div className="space-y-4 text-xl">
                <p>Resepsi Mempelai Putri</p>
                <p>Jumat, 05 Juni 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold mb-16">Galeri</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop',
          ].map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[2rem] shadow-2xl hover:scale-[1.03] transition-all duration-500"
            >
              <img
                src={img}
                alt="Gallery"
                className="w-full h-[420px] object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-blue-950 px-6 text-center">
        <div className="max-w-4xl mx-auto bg-white/10 border border-white/10 backdrop-blur-xl rounded-[2rem] p-10 shadow-2xl">
          <h2 className="text-5xl font-bold mb-8">Lokasi Acara</h2>

          <p className="text-xl text-blue-100 mb-10">
            FQC5+4P5 Tengguli, Kabupaten Jepara, Jawa Tengah
          </p>

          <div className="flex justify-center mb-10">
            <img
              src="/mnt/data/qr_lokasi_pernikahan.png"
              alt="QR Lokasi"
              className="w-64 h-64 rounded-[2rem] bg-white p-4"
            />
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=FQC5+4P5+Tengguli,+Kabupaten+Jepara,+Jawa+Tengah"
            target="_blank"
            className="inline-block bg-blue-500 hover:bg-blue-400 transition px-10 py-4 rounded-full text-lg font-semibold shadow-2xl"
          >
            Buka Google Maps
          </a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold mb-16">Ucapan & Doa</h2>

        <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-[2rem] p-10 shadow-2xl text-left max-w-3xl mx-auto">
          <textarea
            placeholder="Tulis ucapan dan doa..."
            className="w-full h-40 rounded-2xl bg-slate-900 border border-white/10 p-6 text-white outline-none"
          />

          <button className="mt-6 bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-full font-semibold transition-all">
            Kirim Ucapan
          </button>
        </div>
      </section>

      <section className="px-6 pb-28 text-center">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-800 to-blue-600 rounded-[2rem] p-12 shadow-2xl">
          <h2 className="text-5xl font-bold mb-8">Terima Kasih</h2>

          <p className="text-xl leading-relaxed text-blue-100 max-w-2xl mx-auto">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
          </p>

          <p className="mt-10 italic text-2xl text-blue-100">
            Wassalamu'alaikum Warahmatullahi Wabarakatuh
          </p>

          <div className="mt-12 text-5xl font-bold tracking-wide">
            Candra & Aini
          </div>
        </div>
      </section>

      <audio autoPlay loop>
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mp3"
        />
      </audio>
    </div>
  );
}
