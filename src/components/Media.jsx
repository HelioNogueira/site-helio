import React from 'react';

export default function Media() {
  return (
    <section className="py-24 bg-surface-container-low/20">
      <div className="max-w-container-max mx-auto px-margin-mobile">
        <div className="text-center mb-16">
          <span className="font-label-caps text-xs md:text-sm text-primary tracking-widest uppercase">
            05 // HN MEDIA
          </span>
          <h2 className="font-headline-lg text-3xl md:text-5xl font-bold mt-2">
            Produção Audiovisual
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Especializado em: Drone, Reels, Vídeos Institucionais, Cobertura de Eventos, Edição Profissional e Produção de Conteúdo.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          {/* Item 1: Drone */}
          <div className="aspect-[9/16] rounded-xl overflow-hidden glass-card relative group row-span-2">
            <img
              alt="Drone"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQEo2ek71RgoV-ZCOFNQE4YLw8Xt5Wy6AtjBCLg4Rl7-6kBZJ-9p4tj7bBY3zQlrNFZunsn4wvcJncmzj1aISmAyUXyXwuc395rbKzl5j21CQk9CW65Au-dQ9R1OSXDBNzX5dF4btwE00JNKPOKDE0io3lBN8GgA16O_ezJEendxo7EsOJfFB_OGk3Z3OyCfSJT5nnLBFn-XVPiXeZemQGBMTzxt1F01tb_u3Xp3m6kXATH_cfwE4D-gtIXoKhSvpFtdQ-wY0RhEXm"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <span className="font-label-caps text-[10px] text-white uppercase tracking-widest">
                Drone
              </span>
            </div>
          </div>

          {/* Item 2: Reels */}
          <div className="col-span-2 aspect-video rounded-xl overflow-hidden glass-card relative group">
            <img
              alt="Reels"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKsucBl00H0ZuOVvk9szDond1TKdgG3jfNK2njlqGKxBIcgz5dcBlGYKKeMinC4yYCdl36hhKH9NscMlP5sjLzKCjJWYYfWiz53SJqM2tL_FjLr-U9_T8rlloc3Ppd_13fOeUiIesXlN52eCEfo5HXidBsx0YZ-TcKurWgi8ueWgEXcpXQ8hpk9ttA7RX0kdKO4dpfiDVBUdOUdy7dr47CUrW_9zMisTbvxT6ep_-huc-n0XPfPlDg815C9iVPs7waU5HJegUGWjG9"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <span className="font-label-caps text-[10px] text-white uppercase tracking-widest">
                Reels
              </span>
            </div>
          </div>

          {/* Item 3: Vídeos Institucionais */}
          <div className="aspect-[9/16] rounded-xl overflow-hidden glass-card relative group row-span-2">
            <img
              alt="Vídeos Institucionais"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKqratV0lXS5BbbZQq1C1is62eOMkllDHpM2Ip6OVk1NhOEnpiFyNxBjlPzW41JRZCXIXcNXhz0Z6x02C4Z4amaMgXPvP0O9Q0F7CLd6ky6ZBpnSh-zywlqTfxKh74anYUMiadYLymE1W8nvHUPyiVCoWqtHQvIjQEs7rb_Y0lWiN0IoPIWNG7_OhGY0gLAVvF_o15EyxdJPfJyDY4SwiLoCm4rRrBTtszqzjduZlhYk4ok1G7bD8ZNbfwYv-eaNPhkvuMzHQv5RvE"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <span className="font-label-caps text-[10px] text-white uppercase tracking-widest">
                Vídeos Institucionais
              </span>
            </div>
          </div>

          {/* Item 4: Cobertura de Eventos */}
          <div className="aspect-square rounded-xl overflow-hidden glass-card relative group">
            <img
              alt="Cobertura de Eventos"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu60gyeUVTmttwvROj5ojE8vdnL3CsY4l5P07L5pBdL_NHYSG__L3b17j5-fOsUYhur_aJkx2wwBlxVduPk49KYVSx5YGWDVDCfwNscB5ApZIGCLnWXTMj7WmcqRqEoyrDwAyHMuvOUNYff0cYuIO6tYfhWtZ6vMC14QzxG6pDvy5dtd8soOfNKSOmRO_n5f53XbgswnGbx1XLLTyVJhYN5O5ZpEJJMLpSWxy-K7Y922ma-13S3w_M5zrjjBW4fqbJ0jfHyswMh-ij"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <span className="font-label-caps text-[10px] text-white uppercase tracking-widest">
                Cobertura de eventos
              </span>
            </div>
          </div>

          {/* Item 5: Edição Profissional */}
          <div className="aspect-square rounded-xl overflow-hidden glass-card relative group">
            <img
              alt="Edição Profissional"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgtFlO6VqfoYtAZsX6lkTKiHJI8l33SiyhT6W8HzC5WakVl7vpd5b0NuG56NM1vVugmSaxzho96yayLHxoZb4FsfkUb3Y_b_aoh5Ad2G1xozAlLP1C23XSlXkyLS_FvaZJagjb28rHWQ-9xa5dd3hIexGAquN4aP6Fgt01fjhbEpZ293xCBHjhEzKHeqFCCn53VpA3VhYb9f0wc9y_dtaB8_55kYpR-jOX1hBhCreLc9X4tJkocYJncggfq8ueUV4fgg4SwBljlm7H"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <span className="font-label-caps text-[10px] text-white uppercase tracking-widest">
                Edição Profissional
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
