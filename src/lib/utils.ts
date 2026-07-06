export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

export function formatPhone(phone: string): string {
  return phone.replace(/[\s-()]/g, "");
}

export const siteConfig = {
  name: "Opera Textile",
  tagline: "Advanced Textile Printing & Dyeing Solutions",
  description:
    "Delivering world-class digital printing, sublimation printing, and fabric dyeing services with cutting-edge technology and uncompromising quality.",
  url: "https://opera-textile.com",
  email: "info@opera-textile.com",
  phone: "0321 5611156",
  address: "Lahore - 13km Sheikhupura, Thatha Khud Yar, Kot Abdul Malik",
  whatsapp: "+923215611156",
  social: {
    facebook: "https://facebook.com/operatextile",
    instagram: "https://instagram.com/operatextile",
    linkedin: "https://linkedin.com/company/operatextile",
  },
};
