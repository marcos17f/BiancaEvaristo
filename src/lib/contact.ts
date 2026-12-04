// TODO: trocar pelo WhatsApp real da Bianca (DDI+DDD+número, só dígitos). Placeholder 62 = Goiânia.
export const WHATSAPP = "5562900000000"
export const INSTAGRAM = "https://www.instagram.com/biancaevaristod/"
// TODO: número do CRECI (obrigatório em site de corretor).
export const CRECI = "CRECI 00000"

export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
