export const PRIMARY_PHONE_DISPLAY = "91506 14445";
export const PRIMARY_PHONE_HREF = "tel:+919150614445";

export const SHOWROOM_PHONES = [
  { display: "91506 14445", href: "tel:+919150614445" },
  { display: "99943 44145", href: "tel:+919994344145" },
  { display: "85080 84171", href: "tel:+918508084171" },
];

export const SHOWROOM_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=468+Ponnaiyan+Street+Cross+Cut+Road+Ram+Nagar+Gandhipuram+Coimbatore+Tamil+Nadu+641009";

export const INSTAGRAM_URL = "https://www.instagram.com/vipcars_cbe/";
export const YOUTUBE_URL = "https://www.youtube.com/channel/UC8b7fq0bpLhb8Uyeiv0eEwg";

export function whatsappLink(message) {
  if (!message) {
    return "https://wa.me/919150614445";
  }
  return `https://wa.me/919150614445?text=${encodeURIComponent(message)}`;
}
