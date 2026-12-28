import Image from 'next/image';

export function WhatsAppLink() {
  return (
    <a
      href="https://wa.me/996707229299"
      target="_blank"
      rel="noopener noreferrer"
      className="grid size-11 place-items-center rounded-full bg-white/8 transition-colors hover:bg-white/20"
    >
      <Image src="/whatsapp.svg" alt="WhatsApp" width={24} height={24} />
    </a>
  );
}
