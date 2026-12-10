import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../../config/site';
import { Section, Reveal } from '../../components/MotionPrimitives';

export default function VisitPage() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.name}! I'd like to visit or place an order.`
  );

  return (
    <Section variant="cream" className="pt-28 sm:pt-36 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C4161C] block mb-2">
            Visit Us • {siteConfig.city}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[#1F1A18] mb-3">
            Find Us at Fawwara Chowk
          </h1>
          <p className="text-sm sm:text-base text-[#5E544F]">
            Stop by for crispy morning kachoris, evening pani puris, or late
            café coffees.
          </p>
        </Reveal>

        <Reveal className="rounded-[2rem] bg-white border border-[#EAE0D0] shadow-md p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F1E5] text-[#C4161C] flex items-center justify-center shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h2 className="font-display font-bold text-base text-[#1F1A18]">
                  Store Address
                </h2>
                <p className="text-sm sm:text-base text-[#5E544F] mt-1 leading-relaxed">
                  {siteConfig.address}
                </p>
                <p className="text-xs font-bold text-[#C4161C] mt-1">
                  {siteConfig.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F1E5] text-[#C4161C] flex items-center justify-center shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <h2 className="font-display font-bold text-base text-[#1F1A18]">
                  Opening Hours
                </h2>
                <p className="text-sm text-[#5E544F] mt-1">
                  Morning: {siteConfig.hours.morning}
                </p>
                <p className="text-sm text-[#5E544F]">
                  Evening: {siteConfig.hours.evening}
                </p>
                <p className="text-xs font-bold text-[#15803D] mt-1">
                  {siteConfig.hours.days}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#C4161C] hover:bg-[#9E1116] text-white font-bold text-base shadow-md transition-all active:scale-[0.97] btn-shine"
            >
              <MessageCircle size={18} />
              <span>Order on WhatsApp</span>
            </a>
            <a
              href={`tel:${siteConfig.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#1F1A18] hover:bg-[#382F2B] text-white font-bold text-base transition-all active:scale-[0.97]"
            >
              <Phone size={18} />
              <span>Call {siteConfig.primaryPhone}</span>
            </a>
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#F7F1E5] hover:bg-[#EAE0D0] text-[#1F1A18] border border-[#EAE0D0] font-bold text-sm transition-colors"
            >
              <MapPin size={17} className="text-[#C4161C]" />
              <span>Open in Google Maps</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

