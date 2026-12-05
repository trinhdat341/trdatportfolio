import { Mail, MapPin, Phone } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../utils/region';
import { KineticHeadline } from './KineticHeadline';

interface ContactSectionProps {
  lang: Language;
  prefillBrand?: string | null;
  crestRgb?: [number, number, number];
}

export function ContactSection({ lang, crestRgb }: ContactSectionProps) {
  const t = UI_TEXT[lang].contact;

  return (
    <section id="contact" className="scroll-mt-20 border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Heading Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#A1A6B0]">
              {t.eyebrow}
            </p>
            <KineticHeadline
              as="h2"
              text={t.headline}
              crestRgb={crestRgb}
              className="font-shell-display mt-4 text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.12] tracking-tight text-[#F5F4EF]"
            />
          </div>

          {/* Right Direct Contact Card */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#14161B]/90 px-6 py-2 backdrop-blur-sm sm:px-8">
              <div className="flex items-center gap-4 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#1C1F27] text-[#F5F4EF]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#A1A6B0]">{t.emailLabel}</div>
                  <div className="mt-0.5 text-base font-semibold text-[#F5F4EF]">
                    trinhdat341@gmail.com
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#1C1F27] text-[#F5F4EF]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#A1A6B0]">{t.phoneLabel}</div>
                  <div className="mt-0.5 font-shell-mono text-base font-semibold text-[#F5F4EF]">
                    0941929561
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#1C1F27] text-[#F5F4EF]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#A1A6B0]">{t.locationLabel}</div>
                  <div className="mt-0.5 text-base font-semibold text-[#F5F4EF]">
                    {t.locationValue}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
