import QRCode from "qrcode";

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://codershive.in").replace(/\/$/, "");
}

export function getEmployeeProfileUrl(slug: string) {
  return `${getSiteUrl()}/internships/work/${slug}`;
}

export async function generateQrPng(url: string) {
  return QRCode.toBuffer(url, {
    type: "png",
    width: 1024,
    margin: 2,
    color: {
      dark: "#0A1628",
      light: "#FFFFFF",
    },
  });
}
