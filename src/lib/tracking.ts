import { SITE } from '@/config/site';

export const GTM_ID = 'GTM-KSCWDFL3';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

interface LeadUserData {
  phone_sha256_e164?: string;
  phone_sha256_digits?: string;
  email_sha256?: string;
  email_sha256_google?: string;
}

/** Telefonu yalnızca rakamlardan oluşan uluslararası biçime çevirir (905321234567); geçersizse null. */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, '');
  let international = trimmed.startsWith('+');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
    international = true;
  }

  // Türkiye: 5321234567, 05321234567, 905321234567, +90 (0)532 123 45 67
  const tr = digits.match(/^(?:90)?0?([2-58]\d{9})$/);
  if (tr && (!international || digits.startsWith('90'))) return `90${tr[1]}`;

  // Açıkça ülke koduyla yazılmış yabancı numaralar
  if (international && !digits.startsWith('90') && /^[1-9]\d{7,14}$/.test(digits)) return digits;
  return null;
}

export function normalizeEmail(raw: string): string | null {
  const email = raw.replace(/\s/g, '').toLowerCase();
  return /^[^@]+@[^@]+\.[^@]+$/.test(email) ? email : null;
}

/** Google, gmail.com ve googlemail.com adreslerinde @ öncesindeki noktaları yok sayar. */
export function normalizeEmailForGoogle(email: string): string {
  const [local, domain] = email.split('@');
  return domain === 'gmail.com' || domain === 'googlemail.com'
    ? `${local.replace(/\./g, '')}@${domain}`
    : email;
}

async function sha256(value: string): Promise<string> {
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function buildUserData(phone: string, email: string): Promise<LeadUserData> {
  const data: LeadUserData = {};
  const digits = normalizePhone(phone);
  if (digits) {
    data.phone_sha256_e164 = await sha256(`+${digits}`);
    data.phone_sha256_digits = await sha256(digits);
  }
  const mail = normalizeEmail(email);
  if (mail) {
    data.email_sha256 = await sha256(mail);
    data.email_sha256_google = await sha256(normalizeEmailForGoogle(mail));
  }
  return data;
}

/**
 * Form BAŞARIYLA gönderildikten sonra, varsa yönlendirmeden önce `await` ile çağrılır.
 * dataLayer'a yalnızca hash yazılır; ham telefon, e-posta, ad ve mesaj asla yazılmaz.
 * Asla hata fırlatmaz: ölçüm sorunu, iletilmiş bir formu başarısız göstermemeli.
 */
export async function trackLead({ phone, email }: { phone: string; email: string }): Promise<void> {
  let userData: LeadUserData = {};
  try {
    userData = await buildUserData(phone, email);
  } catch (err) {
    console.error('Lead verisi hashlenemedi:', err);
  }

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ lead_user_data: null }); // önceki kullanıcının verisini temizler
    window.dataLayer.push({
      event: 'generate_lead',
      kurum: SITE.name,
      ...(Object.keys(userData).length > 0 ? { lead_user_data: userData } : {}),
    });
  } catch (err) {
    console.error('generate_lead gönderilemedi:', err);
  }
}
