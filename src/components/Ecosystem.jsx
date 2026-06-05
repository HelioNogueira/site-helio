import React from 'react';

export default function Ecosystem() {
  const fields = [
    'Desenvolvimento Web',
    'Design',
    'Audiovisual',
    'Drone',
    'Marketing Digital',
    'Soluções Digitais'
  ];

  return (
    <section className="py-24 bg-surface-container-low/30 overflow-hidden relative">
      <div className="max-w-container-max mx-auto px-margin-mobile text-center mb-16">
        <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
          03 // ECOSSISTEMA
        </span>
        <h2 className="font-headline-lg text-3xl md:text-5xl font-bold mt-2">
          Multidisciplinaridade como Core
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-margin-mobile">
        <div className="relative aspect-video rounded-2xl overflow-hidden glass-card neon-glow border border-primary/30">
          <img
            alt="Ecossistema HN"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida/AP1WRLv1NQaMtsCFQdEQPtKwIHHXMEQr3jspR-2nVhG4nqfUnGKYVZmnFifs99e_fA9vYmB5nVJPdk0BSUsbxvRIOBVtfVxfel8w4p9nSBj0fVM1tJW8uX5ubys3iT8oMmqaLwODWFP9ImxnHbZFgFbxVsfPfUcNwwECz5alcd7rk5aYCIByR57GrHpUxf_6rAjk2eS_mEAUecUjun4pl3hZX_vcttAsO93YB9cg2uf3iAt_BJq33v8m42pA6mEU"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 w-full">
              {fields.map((field, idx) => (
                <div
                  key={idx}
                  className="text-center p-2 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 flex items-center justify-center min-h-[40px]"
                >
                  <p className="text-[10px] font-label-caps text-primary uppercase font-bold tracking-wider">
                    {field}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
