"use client";

import { ShieldCheck, Award, FileCheck, Globe, Star, ThumbsUp } from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "ISO 9001:2015 Certified" },
  { icon: Award, label: "OEKO-TEX Standard 100" },
  { icon: FileCheck, label: "SGS Verified" },
  { icon: Globe, label: "GOTS Compliant" },
  { icon: Star, label: "200+ Happy Clients" },
  { icon: ThumbsUp, label: "24 Years of Excellence" },
];

export default function TrustMarquee() {
  return (
    <section className="relative py-8 bg-navy overflow-hidden border-y border-white/5">
      <div className="flex animate-marquee whitespace-nowrap">
        <div className="flex shrink-0 items-center gap-12 px-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={`a-${i}`} className="flex items-center gap-2 text-white/40 text-sm">
                <Icon size={16} className="text-teal/60" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
        <div className="flex shrink-0 items-center gap-12 px-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={`b-${i}`} className="flex items-center gap-2 text-white/40 text-sm">
                <Icon size={16} className="text-teal/60" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
