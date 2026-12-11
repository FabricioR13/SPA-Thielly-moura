import { useEffect, useState } from 'react';

const WHATSAPP_NUMBER = '5551999999999';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Thielly! Gostaria de agendar um momento no SPA. 💚')}`;
const INSTAGRAM_URL = 'https://www.instagram.com/spa_thiellymoura/';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sapucaia+do+Sul+RS+SPA+Thielly+Moura';

const waLink = (service: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá, Thielly! Gostaria de agendar o serviço: ${service}. 💚`,
  )}`;

const navItems = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Pacotes', href: '#pacotes' },
  { label: 'Contato', href: '#contato' },
];

const services = [
  {
    name: 'Head Spa Simples',
    description: 'Terapia Head Spa com lavagem e hidratação dos cabelos para renovar seu couro cabeludo e trazer leveza.',
    duration: '1h',
    price: 'R$ 200',
    priceNote: '',
    featured: false,
    icon: 'sparkle' as const,
    includes: ['Terapia Head Spa', 'Lavagem e hidratação', 'Momento de relaxamento'],
  },
  {
    name: 'Head Spa Plus',
    description: 'A combinação perfeita de cuidado capilar e relaxamento, com escalda-pés para uma experiência ainda mais completa.',
    duration: '1h 20min',
    price: 'R$ 250',
    priceNote: '',
    featured: true,
    icon: 'leaf' as const,
    includes: ['Terapia Head Spa', 'Hidratação dos cabelos', 'Escalda-pés'],
  },
  {
    name: 'Head Spa Premium',
    description: 'Nossa experiência mais completa: cuidado capilar, facial e escalda-pés em um ritual de bem-estar profundo.',
    duration: '1h 45min',
    price: 'R$ 300',
    priceNote: '',
    featured: false,
    icon: 'crown' as const,
    includes: ['Terapia Head Spa', 'Hidratação dos cabelos e rosto', 'Escalda-pés', 'Massagem facial'],
  },
  {
    name: 'Massagem',
    description: 'Escolha a técnica ideal para o seu momento: terapêutica, drenagem, modeladora ou relaxante.',
    duration: '1h 10min',
    price: 'R$ 150',
    priceNote: '',
    featured: false,
    icon: 'hands' as const,
    includes: ['Terapêutica', 'Drenagem linfática', 'Modeladora ou relaxante'],
  },
];

const massageTypes = [
  {
    title: 'Massagem Relaxante',
    description:
      'Reduz o estresse, alivia tensões e proporciona relaxamento profundo para corpo e mente.',
    tags: ['Mais leveza', 'Mais calma', 'Mais você'],
    icon: 'relax' as const,
  },
  {
    title: 'Massagem Terapêutica',
    description:
      'Alivia dores musculares, melhora a circulação e devolve mobilidade e bem-estar ao seu dia a dia.',
    tags: ['Alívio', 'Equilíbrio', 'Qualidade de vida'],
    icon: 'therapy' as const,
  },
  {
    title: 'Drenagem Linfática',
    description:
      'Reduz inchaços, melhora a circulação e promove leveza e sensação de bem-estar.',
    tags: ['Desincha', 'Detox', 'Leveza'],
    icon: 'drain' as const,
  },
];

const packages = [
  {
    name: 'Pacote 5 Sessões',
    description:
      '5 sessões de massagem corporal (terapêutica, relaxante, drenagem ou pós-operatório).',
    duration: '1h por sessão',
    price: 'R$ 650',
    highlight: 'Ideal para começar',
    perSession: 'R$ 130/sessão',
  },
  {
    name: 'Pacote 10 Sessões',
    description:
      '10 sessões de massagem corporal (terapêutica, drenagem, modeladora ou pós-operatório).',
    duration: '1h por sessão',
    price: 'R$ 1.100',
    highlight: 'Melhor custo-benefício',
    perSession: 'R$ 110/sessão',
  },
];

const benefits = [
  {
    title: 'Atendimento personalizado',
    description: 'Cada sessão é pensada para o que você precisa naquele momento.',
    icon: 'heart' as const,
  },
  {
    title: 'Ambiente acolhedor',
    description: 'Um espaço tranquilo em Sapucaia do Sul para você desacelerar de verdade.',
    icon: 'home' as const,
  },
  {
    title: 'Técnicas que transformam',
    description: 'Cuidado profissional com foco em relaxamento, saúde e autoestima.',
    icon: 'star' as const,
  },
  {
    title: 'Experiência completa',
    description: 'Do Head Spa às massagens, cada detalhe é feito para o seu bem-estar.',
    icon: 'spa' as const,
  },
];

function Icon({ name, className = '' }: { name: string; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
          <path d="M18.5 14l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" />
          <path d="M5 15l.7 1.8 1.8.7-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7L5 15z" />
        </svg>
      );
    case 'leaf':
      return (
        <svg {...common}>
          <path d="M12 21c-4.5 0-7.5-3-7.5-7.2C4.5 8.2 9 4.2 19 3c-.6 8.2-3.7 13.8-9 16.5" />
          <path d="M7 14c2.2.4 4.2 1.7 5.8 3.8" />
        </svg>
      );
    case 'crown':
      return (
        <svg {...common}>
          <path d="M4 18h16" />
          <path d="M5 16l-1-9 5 4 3-7 3 7 5-4-1 9H5z" />
        </svg>
      );
    case 'hands':
      return (
        <svg {...common}>
          <path d="M7 11.5V6.5a1.5 1.5 0 013 0V11" />
          <path d="M10 10.5V5.5a1.5 1.5 0 013 0V10" />
          <path d="M13 10.5V6.5a1.5 1.5 0 013 0v5.5" />
          <path d="M16 12V8.5a1.5 1.5 0 013 0V14c0 3.5-2.5 6-6 6h-1c-2 0-3.5-.8-4.7-2.3L4 13.8a1.4 1.4 0 012.2-1.7L7 13" />
        </svg>
      );
    case 'relax':
      return (
        <svg {...common}>
          <path d="M12 21a7 7 0 100-14 7 7 0 000 14z" />
          <path d="M9 10h.01M15 10h.01" />
          <path d="M9 14c.8 1 1.8 1.5 3 1.5s2.2-.5 3-1.5" />
        </svg>
      );
    case 'therapy':
      return (
        <svg {...common}>
          <path d="M12 3v3" />
          <path d="M12 18v3" />
          <path d="M4.2 7.2l2.1 1.2" />
          <path d="M17.7 15.6l2.1 1.2" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
          <path d="M4.2 16.8l2.1-1.2" />
          <path d="M17.7 8.4l2.1-1.2" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
    case 'drain':
      return (
        <svg {...common}>
          <path d="M12 3c-3 4-6 7.2-6 11a6 6 0 0012 0c0-3.8-3-7-6-11z" />
          <path d="M9 14c.4 1.2 1.5 2 2.8 2" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 20.5l-1.4-1.3C5.4 14.4 2 11.3 2 7.7 2 4.8 4.2 2.5 7.1 2.5c1.6 0 3.2.8 4.2 2.1.9-1.1 2.2-1.9 3.8-2.1 3.4-.4 6.2 2.2 6.2 5.7 0 3.6-3.4 6.7-8.6 11.5L12 20.5z" />
        </svg>
      );
    case 'home':
      return (
        <svg {...common}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5.5 9.8V21h13V9.8" />
          <path d="M10 21v-5h4v5" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3z" />
        </svg>
      );
    case 'spa':
      return (
        <svg {...common}>
          <path d="M12 8c-2.5 0-4.5 2-4.5 4.5S9.5 17 12 17s4.5-2 4.5-4.5S14.5 8 12 8z" />
          <path d="M12 3v2" />
          <path d="M12 19v2" />
          <path d="M4.2 6.2l1.4 1.4" />
          <path d="M18.4 16.4l1.4 1.4" />
          <path d="M3 12h2" />
          <path d="M19 12h2" />
          <path d="M4.2 17.8l1.4-1.4" />
          <path d="M18.4 7.6l1.4-1.4" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.3" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1A19.5 19.5 0 013.2 10.8 19.8 19.8 0 01.1 2.2 2 2 0 012.1 0h3a2 2 0 012 1.7c.1.9.4 1.7.7 2.5a2 2 0 01-.5 2.1L6 7.9a16 16 0 006.1 6.1l1.6-1.3a2 2 0 012.1-.5c.8.3 1.6.6 2.5.7A2 2 0 0122 16.9z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      );
    case 'arrowDown':
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="M6 13l6 6 6-6" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common} strokeWidth={1.8}>
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      );
    case 'quote':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      );
    default:
      return null;
  }
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12"
        style={{ background: 'linear-gradient(145deg, #A7C98D 0%, #6A945C 100%)' }}
      >
        <span
          className="font-serif text-[1.3rem] font-semibold tracking-wide text-white sm:text-[1.4rem]"
          style={{ lineHeight: 1, marginTop: '2px' }}
        >
          TH
        </span>
        <div className="absolute inset-[3px] rounded-full border border-white/35" />
      </div>
      <div className="leading-none">
        <p
          className={`font-serif text-[1.2rem] font-semibold tracking-[0.03em] sm:text-[1.35rem] ${
            light ? 'text-white' : 'text-[#3E4A38]'
          }`}
        >
          Thielly Moura
        </p>
        <p
          className={`mt-1 text-[0.58rem] font-semibold tracking-[0.28em] uppercase sm:text-[0.62rem] ${
            light ? 'text-white/75' : 'text-[#7A8A72]'
          }`}
        >
          Head Spa & Massagens
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className={`section-label ${light ? '!text-[#D7E6CF] before:!bg-[#D7E6CF]/50' : ''} ${align === 'center' ? 'justify-center' : ''}`}>
        {eyebrow}
      </span>
      <h2
        className={`font-serif mt-5 text-4xl leading-[1.08] font-semibold tracking-[-0.01em] sm:text-5xl md:text-[3.4rem] ${
          light ? 'text-white' : 'text-[#3C3A35]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[1rem] leading-7 sm:text-[1.05rem] ${
            light ? 'text-white/82' : 'text-[#6F6A63]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formName, setFormName] = useState('');
  const [formService, setFormService] = useState('');
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const show = (el: Element) => el.classList.add('visible');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => obs.observe(el));

    // Fallback for above-the-fold content
    const timer = window.setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 120) show(el);
      });
    }, 350);

    return () => {
      obs.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      'Olá, Thielly! Gostaria de agendar um momento no SPA. 💚',
      formName ? `\n\nNome: ${formName}` : '',
      formService ? `\nServiço: ${formService}` : '',
      formMessage ? `\nMensagem: ${formMessage}` : '',
    ];
    const text = parts.join('');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const faqs = [
    {
      q: 'O que é o Head Spa?',
      a: 'O Head Spa é um ritual de cuidado para o couro cabeludo e cabelos, que combina limpeza, hidratação, massagem e relaxamento. Além de cuidar da saúde dos fios, proporciona uma sensação profunda de leveza e bem-estar.',
    },
    {
      q: 'Como faço para agendar?',
      a: 'Você pode agendar pelo WhatsApp ou pelo Instagram. Basta clicar em "Agendar horário" aqui no site e me chamar. Vou te ajudar a escolher o melhor serviço e horário para você.',
    },
    {
      q: 'Onde fica o SPA Thielly Moura?',
      a: 'O atendimento é em Sapucaia do Sul - RS. Ao entrar em contato, você recebe todas as informações de localização e orientações para o seu atendimento.',
    },
    {
      q: 'Quais formas de pagamento são aceitas?',
      a: 'Entre em contato pelo WhatsApp para confirmar as formas de pagamento disponíveis e tirar qualquer dúvida antes do seu agendamento.',
    },
  ];

  const isLightHero = !scrolled && !menuOpen;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3D3A35]">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF7F2]/95 shadow-[0_2px_20px_rgba(61,58,53,0.06)] backdrop-blur-md'
            : menuOpen
              ? 'bg-[#FAF7F2]/95 backdrop-blur-md'
              : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="relative z-10"
          >
            <Logo light={isLightHero} />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative py-1 text-[0.9rem] transition-colors duration-250 after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  isLightHero
                    ? 'text-white/85 hover:text-white after:bg-white/80'
                    : 'text-[#5f5a55] hover:text-[#4E6B42] after:bg-[#6E8B5E]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.9rem] font-medium transition-all duration-300 ${
                isLightHero
                  ? 'border border-white/45 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/70'
                  : 'bg-[#6E8B5E] text-white border border-[#6E8B5E] hover:bg-[#5D7A50] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(78,107,66,0.22)]'
              }`}
            >
              Agendar horário
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>

          <button
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition lg:hidden ${
              isLightHero
                ? 'border-white/35 bg-white/10 text-white hover:bg-white/20'
                : 'border-[#D9D2C8] bg-white/70 text-[#5F5A55] hover:border-[#B9C9AE] hover:text-[#4E6B42]'
            }`}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden border-t border-[#E8E1D7] bg-[#FAF7F2]/98 backdrop-blur-md transition-all duration-300 lg:hidden ${
            menuOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0 border-transparent'
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="rounded-xl px-3 py-3 text-[0.95rem] text-[#5F5A55] transition hover:bg-[#F0EAE0] hover:text-[#4E6B42]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 justify-center"
            >
              Agendar horário
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>
      {/* Hero */}
      <section id="inicio" className="relative flex min-h-[92vh] items-end overflow-hidden pt-24">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="./foto.jpeg"
            alt="Momento de relaxamento no Head Spa"
            className="hero-image-zoom h-full w-full object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2F3A2A]/72 via-[#3B4735]/52 to-[#3B4735]/18" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2F3A2A]/55 via-transparent to-[#2F3A2A]/10" />
        </div>

        {/* Decorative elements */}
        <div className="pointer-events-none absolute top-28 right-[8%] hidden h-40 w-40 rounded-full border border-white/20 md:block animate-float-slow" />
        <div className="pointer-events-none absolute top-44 right-[14%] hidden h-20 w-20 rounded-full border border-white/15 md:block animate-float-slow-2" />
        <div className="pointer-events-none absolute bottom-28 right-[10%] hidden text-white/15 lg:block animate-breathe">
          <svg width="180" height="180" viewBox="0 0 200 200" fill="none">
            <path d="M100 10C100 10 130 50 130 90C130 118 116 140 100 155C84 140 70 118 70 90C70 50 100 10 100 10Z" stroke="currentColor" strokeWidth="1" />
            <path d="M100 45V155" stroke="currentColor" strokeWidth="1" />
            <path d="M100 75C115 68 125 60 132 50" stroke="currentColor" strokeWidth="1" />
            <path d="M100 95C85 88 75 78 68 68" stroke="currentColor" strokeWidth="1" />
            <path d="M100 115C118 106 128 96 135 86" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="reveal inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[0.72rem] font-semibold tracking-[0.22em] text-white/90 uppercase backdrop-blur-sm">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B9D9A8]" />
              Sapucaia do Sul • RS
            </div>

            <h1 className="reveal reveal-delay-1 font-serif mt-7 text-5xl leading-[0.95] font-semibold tracking-[-0.02em] text-white sm:text-6xl md:text-7xl">
              Seu momento
              <span className="block text-[#DCEBCF] italic">de cuidado.</span>
            </h1>

            <p className="reveal reveal-delay-2 mt-7 max-w-xl text-[1.02rem] leading-8 text-white/85 sm:text-[1.12rem]">
              Head Spa e massagens pensados para aliviar o estresse, renovar suas energias e devolver leveza ao seu dia. Aqui, você é a prioridade.
            </p>

            <div className="reveal reveal-delay-3 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#7A9A69] !border-[#7A9A69] hover:!bg-[#658454] hover:!border-[#658454] !px-8 !py-4 text-[0.95rem]">
                Agendar meu momento
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <button
                onClick={() => handleNavClick('#servicos')}
                className="btn-outline-light !px-8 !py-4 text-[0.95rem]"
              >
                Conhecer serviços
              </button>
            </div>

            <div className="reveal reveal-delay-4 mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#D7E9C9]">
                  <Icon name="sparkle" className="h-4 w-4" />
                </span>
                <span>Head Spa</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#D7E9C9]">
                  <Icon name="hands" className="h-4 w-4" />
                </span>
                <span>Massagens</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#D7E9C9]">
                  <Icon name="heart" className="h-4 w-4" />
                </span>
                <span>Bem-estar & autoestima</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => handleNavClick('#sobre')}
          aria-label="Rolar para baixo"
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/70 transition hover:text-white md:flex"
        >
          <span className="text-[0.65rem] tracking-[0.3em] uppercase">Role</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
            <Icon name="arrowDown" className="h-4 w-4 animate-bounce" />
          </span>
        </button>
      </section>

      {/* Marquee */}
      <div className="relative overflow-hidden border-y border-[#DCE5D5] bg-[#EEF3EA] py-4">
        <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-6 pr-6">
              {[
                'Head Spa',
                'Massagem Relaxante',
                'Drenagem Linfática',
                'Massagem Terapêutica',
                'Bem-estar',
                'Autoestima',
                'Sapucaia do Sul',
                'Cuidado que transforma',
              ].map((item) => (
                <span key={`${i}-${item}`} className="flex items-center gap-6">
                  <span className="font-serif text-[1.05rem] italic text-[#5E7356] sm:text-[1.15rem]">
                    {item}
                  </span>
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8BE99]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="sobre" className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -top-10 -left-10 h-56 w-56 rounded-full bg-[#E6EFE0] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#F0E8D9] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="reveal relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#EAE4D9]">
              <img
                src="https://images.pexels.com/photos/6187418/pexels-photo-6187418.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=900"
                alt="Massagem relaxante em ambiente acolhedor"
                className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[620px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D3A35]/20 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-2 rounded-2xl border border-[#E6DDD0] bg-[#FBF8F3]/95 px-6 py-5 shadow-[0_15px_40px_rgba(61,58,53,0.08)] backdrop-blur-sm sm:-right-6 sm:px-7">
              <p className="font-serif text-3xl font-semibold text-[#6E8B5E]">SPA</p>
              <p className="mt-1 text-sm leading-5 text-[#6F6A63]">
                Um espaço pensado
                <br />
                para o seu bem-estar
              </p>
            </div>

            {/* Decorative leaf */}
            <div className="pointer-events-none absolute -top-5 -left-5 hidden text-[#9DB58D] sm:block animate-float-slow">
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M12 21c-4.5 0-7.5-3-7.5-7.2C4.5 8.2 9 4.2 19 3c-.6 8.2-3.7 13.8-9 16.5" />
                <path d="M7 14c2.2.4 4.2 1.7 5.8 3.8" />
              </svg>
            </div>
          </div>

          <div className="reveal reveal-delay-2 lg:pl-4">
            <SectionHeading
              eyebrow="Sobre o SPA"
              title="Cuidar de você é a nossa essência."
              description="No SPA Thielly Moura, cada atendimento é um convite para desacelerar. Aqui, você encontra um ambiente acolhedor em Sapucaia do Sul, com técnicas que unem relaxamento, saúde e autoestima em uma experiência feita com carinho e presença."
            />

            <div className="mt-10 space-y-5">
              {[
                {
                  title: 'Atendimento com presença',
                  text: 'Você é recebida com atenção e cuidado do início ao fim.',
                },
                {
                  title: 'Técnicas personalizadas',
                  text: 'Cada corpo é único — e o seu momento também deve ser.',
                },
                {
                  title: 'Bem-estar de verdade',
                  text: 'Mais do que um serviço, uma pausa para respirar e se reconectar.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#EDF3E8] text-[#6E8B5E]">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-[#3D3A35]">{item.title}</p>
                    <p className="mt-1 text-[0.94rem] leading-6 text-[#6F6A63]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Quero agendar
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Icon name="instagram" className="h-4 w-4" />
                Conhecer no Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="bg-[#F3EFE8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="reveal flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Nossos serviços"
              title="Escolha o cuidado que seu corpo pede."
              description="Do Head Spa às massagens, cada experiência foi pensada para trazer relaxamento, leveza e bem-estar. Veja os serviços e agende o seu momento."
            />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline hidden shrink-0 lg:inline-flex"
            >
              Tirar dúvidas
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.name}
                className={`reveal reveal-delay-${Math.min(index + 1, 4)} service-card relative flex h-full flex-col rounded-[1.75rem] border p-7 ${
                  service.featured
                    ? 'border-[#BFD3B2] bg-white shadow-[0_18px_45px_rgba(110,139,94,0.10)]'
                    : 'border-[#E3DDD2] bg-[#FBF9F5]'
                }`}
              >
                {service.featured && (
                  <span className="absolute -top-3 left-7 inline-flex rounded-full bg-[#6E8B5E] px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] text-white uppercase">
                    Mais procurado
                  </span>
                )}

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    service.featured ? 'bg-[#6E8B5E] text-white' : 'bg-[#EDF3E8] text-[#6E8B5E]'
                  }`}
                >
                  <Icon name={service.icon} className="h-6 w-6" />
                </div>

                <h3 className="font-serif mt-6 text-2xl leading-tight font-semibold text-[#3D3A35]">
                  {service.name}
                </h3>
                <p className="mt-3 text-[0.93rem] leading-6 text-[#6F6A63]">{service.description}</p>

                <div className="mt-6 space-y-2.5">
                  {service.includes.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-[0.86rem] text-[#5F5A55]">
                      <span className="mt-0.5 text-[#7E9A70]">
                        <Icon name="check" className="h-4 w-4" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-end justify-between gap-4 border-t border-[#E8E1D7] pt-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-[#7A756F]">
                      <Icon name="clock" className="h-4 w-4" />
                      <span>{service.duration}</span>
                    </div>
                    <p className="font-serif mt-2 text-3xl font-semibold text-[#4E6B42]">{service.price}</p>
                  </div>
                </div>

                <a
                  href={waLink(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ${
                    service.featured
                      ? 'bg-[#6E8B5E] text-white hover:bg-[#5D7A50]'
                      : 'border border-[#D2DCCC] bg-transparent text-[#4E6B42] hover:bg-[#EEF3EA]'
                  }`}
                >
                  Agendar este serviço
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>

          <div className="reveal mt-8 rounded-2xl border border-[#DCE6D5] bg-[#EEF3EA] px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white text-[#6E8B5E]">
                  <Icon name="sparkle" className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-[#3F4A38]">Quer deixar seu momento ainda mais completo?</p>
                  <p className="mt-1 text-sm text-[#66735F]">
                    Acrescente uma massagem relaxante ao seu SPA por apenas <span className="font-semibold text-[#4E6B42]">R$ 100</span>.
                  </p>
                </div>
              </div>
              <a
                href={waLink('Head Spa + Massagem Relaxante (adicional)')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#4E6B42] transition hover:text-[#3F5A36] sm:self-center"
              >
                Quero aproveitar
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Massage Techniques */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <SectionHeading
                eyebrow="Técnicas que transformam"
                title="Cada toque, um propósito."
                description="No SPA Thielly Moura, cada técnica é pensada para promover equilíbrio, alívio e leveza para o seu dia a dia."
              />

              <div className="mt-10 space-y-5">
                {massageTypes.map((type) => (
                  <div
                    key={type.title}
                    className="group rounded-2xl border border-[#E7E1D7] bg-white/70 p-5 transition-all duration-300 hover:border-[#CFE0C5] hover:bg-white hover:shadow-[0_10px_30px_rgba(110,139,94,0.06)] sm:p-6"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#EDF3E8] text-[#6E8B5E] transition-colors duration-300 group-hover:bg-[#6E8B5E] group-hover:text-white">
                        <Icon name={type.icon} className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-[1.45rem] font-semibold text-[#3D3A35]">{type.title}</h3>
                        <p className="mt-2 text-[0.93rem] leading-6 text-[#6F6A63]">{type.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {type.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#F4F1EA] px-3 py-1 text-[0.72rem] font-medium tracking-wide text-[#6B7A62]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal reveal-delay-2 relative">
              <div className="relative overflow-hidden rounded-[2rem]">
                <img
                  src="https://images.pexels.com/photos/35884499/pexels-photo-35884499.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=900"
                  alt="Ambiente de spa com toalhas e vela"
                  className="h-[420px] w-full object-cover sm:h-[540px] lg:h-[700px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A3A32]/35 via-transparent to-transparent" />
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/88 p-6 shadow-[0_10px_30px_rgba(61,58,53,0.10)] backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8 sm:p-7">
                <p className="font-serif text-2xl leading-snug font-semibold text-[#3D3A35] sm:text-[1.7rem]">
                  “Permita-se esse momento.
                  <span className="text-[#6E8B5E] italic"> Você merece.</span>”
                </p>
                <p className="mt-3 text-sm text-[#6F6A63]">— SPA Thielly Moura</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="pacotes" className="relative overflow-hidden bg-[#5F7A54] py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full border border-white/40" />
          <div className="absolute -top-8 -right-8 h-56 w-56 rounded-full border border-white/30" />
          <div className="absolute bottom-10 left-10 h-40 w-40 rounded-full border border-white/20" />
        </div>
        <div className="pointer-events-none absolute top-0 left-0 h-full w-full bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.12),transparent_55%)]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Pacotes & experiências"
              title="Mais momentos de cuidado para você."
              description="Para quem quer transformar o autocuidado em rotina, nossos pacotes oferecem continuidade, economia e resultados ainda melhores."
              light
            />
            <p className="max-w-sm text-sm leading-6 text-white/75 lg:text-right">
              Perfeito para quem busca constância no bem-estar ou quer presentear alguém especial.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={`reveal reveal-delay-${index + 1} rounded-[1.75rem] border p-7 sm:p-8 ${
                  index === 1
                    ? 'border-white/30 bg-white/14 backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.10)]'
                    : 'border-white/15 bg-white/8 backdrop-blur-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] text-[#EDF5E8] uppercase">
                    {pkg.highlight}
                  </span>
                  {index === 1 && (
                    <span className="font-serif text-lg italic text-[#E4EDD9]">Favorito</span>
                  )}
                </div>

                <h3 className="font-serif mt-6 text-3xl font-semibold text-white">{pkg.name}</h3>
                <p className="mt-3 text-[0.94rem] leading-6 text-white/78">{pkg.description}</p>

                <div className="mt-8 space-y-3 text-sm text-white/85">
                  <div className="flex items-center gap-2.5">
                    <Icon name="clock" className="h-4 w-4 text-[#D7E9C9]" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Icon name="sparkle" className="h-4 w-4 text-[#D7E9C9]" />
                    <span>{pkg.perSession}</span>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="font-serif text-4xl font-semibold text-white">{pkg.price}</p>
                  <a
                    href={waLink(pkg.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#4E6B42] transition-all duration-300 hover:bg-[#F3F7F0] hover:shadow-lg"
                  >
                    Quero este pacote
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}

            {/* Special combo */}
            <div className="reveal reveal-delay-3 rounded-[1.75rem] border border-[#DCE8D4]/30 bg-[#FBF8F2] p-7 text-[#3D3A35] sm:p-8">
              <span className="inline-flex rounded-full bg-[#EDF3E8] px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] text-[#5E7753] uppercase">
                Experiência especial
              </span>
              <h3 className="font-serif mt-6 text-3xl font-semibold text-[#3D3A35]">Combo Aniversariante</h3>
              <p className="mt-3 text-[0.94rem] leading-6 text-[#6F6A63]">
                Uma experiência exclusiva para celebrar você com carinho, relaxamento e surpresas.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  '2h de atendimento',
                  'Head Spa Premium',
                  'Massagem relaxante completa',
                  'Mimo especial surpresa',
                  'Uma bebida à sua escolha',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#5F5A55]">
                    <span className="mt-0.5 text-[#7E9A70]">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-[#E7E0D5] pt-6">
                <p className="font-serif text-2xl font-semibold text-[#4E6B42]">Consulte disponibilidade</p>
                <a
                  href={waLink('Combo Aniversariante')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C9D8BE] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#4E6B42] transition-all duration-300 hover:bg-[#EEF3EA]"
                >
                  Quero saber mais
                  <Icon name="arrowRight" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-2xl text-center">
            <SectionHeading
              eyebrow="Por que escolher o SPA Thielly Moura"
              title="Um cuidado que vai além do procedimento."
              description="Cada detalhe foi pensado para que você se sinta acolhida, relaxada e renovada."
              align="center"
            />
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`reveal reveal-delay-${Math.min(index + 1, 4)} rounded-[1.5rem] border border-[#E6E0D6] bg-[#FBF9F5] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D2DEC8] hover:shadow-[0_14px_35px_rgba(110,139,94,0.08)]`}
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF3E8] text-[#6E8B5E]">
                  <Icon name={benefit.icon} className="h-6 w-6" />
                </div>
                <h3 className="font-serif mt-6 text-[1.55rem] font-semibold leading-tight text-[#3D3A35]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-6 text-[#6F6A63]">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual CTA Banner */}
      <section className="relative overflow-hidden py-24 sm:py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6186740/pexels-photo-6186740.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
            alt="Ambiente relaxante com vela e toalhas"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#3C4A36]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2F3A2A]/50 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="reveal max-w-2xl">
            <span className="section-label !text-[#DCEBCF] before:!bg-[#DCEBCF]/50">Seu momento chegou</span>
            <h2 className="font-serif mt-6 text-4xl leading-[1.08] font-semibold text-white sm:text-5xl md:text-6xl">
              Você merece uma pausa
              <span className="block text-[#DCEBCF] italic">que cuida de você.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-8 text-white/85">
              Agende seu Head Spa ou massagem e viva uma experiência de relaxamento, saúde e autoestima no SPA Thielly Moura.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#8AA57A] !border-[#8AA57A] hover:!bg-[#769268] hover:!border-[#769268] !px-8 !py-4">
                Agendar pelo WhatsApp
                <Icon name="whatsapp" className="h-4 w-4" />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-light !px-8 !py-4">
                <Icon name="instagram" className="h-4 w-4" />
                Ver no Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / FAQ */}
      <section id="contato" className="bg-[#F3EFE8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <SectionHeading
                eyebrow="Contato & agendamento"
                title="Vamos agendar o seu momento?"
                description="Entre em contato pelo WhatsApp ou Instagram para tirar dúvidas e reservar seu horário. Será um prazer cuidar de você."
              />

              <div className="mt-10 space-y-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#E3DDD2] bg-[#FBF9F5] p-5 transition-all duration-300 hover:border-[#CFE0C5] hover:bg-white"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#EDF3E8] text-[#5E8B57]">
                    <Icon name="whatsapp" className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#3D3A35]">WhatsApp</p>
                    <p className="mt-0.5 text-sm text-[#6F6A63]">Agende seu horário de forma rápida</p>
                  </div>
                  <span className="text-[#8A9A80] transition-transform duration-300 group-hover:translate-x-1">
                    <Icon name="arrowRight" className="h-5 w-5" />
                  </span>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#E3DDD2] bg-[#FBF9F5] p-5 transition-all duration-300 hover:border-[#CFE0C5] hover:bg-white"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#EDF3E8] text-[#6E8B5E]">
                    <Icon name="instagram" className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#3D3A35]">Instagram</p>
                    <p className="mt-0.5 text-sm text-[#6F6A63]">@spa_thiellymoura</p>
                  </div>
                  <span className="text-[#8A9A80] transition-transform duration-300 group-hover:translate-x-1">
                    <Icon name="arrowRight" className="h-5 w-5" />
                  </span>
                </a>

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#E3DDD2] bg-[#FBF9F5] p-5 transition-all duration-300 hover:border-[#CFE0C5] hover:bg-white"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#EDF3E8] text-[#6E8B5E]">
                    <Icon name="pin" className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#3D3A35]">Localização</p>
                    <p className="mt-0.5 text-sm text-[#6F6A63]">Sapucaia do Sul — Rio Grande do Sul</p>
                  </div>
                  <span className="text-[#8A9A80] transition-transform duration-300 group-hover:translate-x-1">
                    <Icon name="arrowRight" className="h-5 w-5" />
                  </span>
                </a>
              </div>

              <div className="mt-12">
                <p className="text-sm font-semibold tracking-[0.16em] text-[#7A8A72] uppercase">Dúvidas frequentes</p>
                <div className="mt-5 space-y-3">
                  {faqs.map((faq, index) => {
                    const isOpen = activeFaq === index;
                    return (
                      <div
                        key={faq.q}
                        className="rounded-2xl border border-[#E3DDD2] bg-[#FBF9F5] px-5"
                      >
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : index)}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left"
                          aria-expanded={isOpen}
                        >
                          <span className="font-medium text-[#3D3A35]">{faq.q}</span>
                          <span
                            className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#D8D2C8] text-[#6E8B5E] transition-transform duration-300 ${
                              isOpen ? 'rotate-45' : ''
                            }`}
                          >
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                          </span>
                        </button>
                        <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                          <div>
                            <p className="pb-5 text-[0.92rem] leading-7 text-[#6F6A63]">{faq.a}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="reveal reveal-delay-2">
              <div className="rounded-[2rem] border border-[#E3DDD2] bg-white p-7 shadow-[0_18px_45px_rgba(61,58,53,0.05)] sm:p-9">
                <p className="font-serif text-3xl font-semibold text-[#3D3A35]">Agende seu horário</p>
                <p className="mt-3 text-[0.94rem] leading-6 text-[#6F6A63]">
                  Preencha os dados abaixo e você será direcionada para o WhatsApp com a mensagem pronta.
                </p>

                <form onSubmit={handleFormSubmit} className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#4D4A45]">
                      Seu nome
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Como você gostaria de ser chamada?"
                      className="w-full rounded-xl border border-[#DDD6CB] bg-[#FCFAF7] px-4 py-3.5 text-[0.94rem] text-[#3D3A35] placeholder:text-[#A8A29B] transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-2 block text-sm font-medium text-[#4D4A45]">
                      Serviço de interesse
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        value={formService}
                        onChange={(e) => setFormService(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-[#DDD6CB] bg-[#FCFAF7] px-4 py-3.5 pr-10 text-[0.94rem] text-[#3D3A35] transition focus:border-[#9bb38d] focus:outline-none focus:ring-2 focus:ring-[#6E8B5E]/10"
                      >
                        <option value="">Selecione um serviço</option>
                        <option value="Head Spa Simples">Head Spa Simples (1h - R$ 200)</option>
                        <option value="Head Spa Plus">Head Spa Plus (1h 20min - R$ 250)</option>
                        <option value="Head Spa Premium">Head Spa Premium (1h 45min - R$ 300)</option>
                        <option value="Massagem">Massagem (1h 10min - R$ 150)</option>
                        <option value="Pacote 5 sessões de massagem">Pacote 5 sessões de massagem (R$ 650)</option>
                        <option value="Pacote 10 sessões de massagem">Pacote 10 sessões de massagem (R$ 1.100)</option>
                        <option value="Combo Aniversariante">Combo Aniversariante</option>
                        <option value="Outro / Quero tirar dúvidas">Outro / Quero tirar dúvidas</option>
                      </select>
                      <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#7A8A72]">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#4D4A45]">
                      Mensagem (opcional)
                    </label>
                    <textarea
                      id="message"
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Conte o melhor dia/horário para você ou tire uma dúvida..."
                      rows={4}
                      className="w-full resize-none rounded-xl border border-[#DDD6CB] bg-[#FCFAF7] px-4 py-3.5 text-[0.94rem] text-[#3D3A35] placeholder:text-[#A8A29B] transition"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center !py-4 text-[0.95rem]">
                    <Icon name="whatsapp" className="h-4 w-4" />
                    Enviar pelo WhatsApp
                  </button>

                  <p className="text-center text-xs leading-5 text-[#8A857F]">
                    Ao clicar, você será redirecionada para o WhatsApp com sua mensagem pronta.
                  </p>
                </form>

                <div className="mt-8 flex items-center gap-4 rounded-2xl bg-[#F6F4EF] p-5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#EDF3E8] text-[#6E8B5E]">
                    <Icon name="clock" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#3D3A35]">Atendimento com hora marcada</p>
                    <p className="mt-0.5 text-sm text-[#6F6A63]">Agende seu horário e venha viver esse momento de cuidado.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3F4D3A] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Logo light />
              <p className="mt-6 max-w-sm text-[0.94rem] leading-7 text-white/72">
                Head Spa e massagens em Sapucaia do Sul - RS. Um espaço criado para você desacelerar, cuidar de si e se sentir ainda mais leve.
              </p>
              <div className="mt-7 flex items-center gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition hover:bg-white/12 hover:text-white"
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition hover:bg-white/12 hover:text-white"
                >
                  <Icon name="instagram" className="h-5 w-5" />
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Localização"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition hover:bg-white/12 hover:text-white"
                >
                  <Icon name="pin" className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <p className="text-sm font-semibold tracking-[0.16em] text-white/60 uppercase">Navegação</p>
              <ul className="mt-5 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="text-[0.94rem] text-white/75 transition hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-sm font-semibold tracking-[0.16em] text-white/60 uppercase">Serviços</p>
              <ul className="mt-5 space-y-3 text-[0.94rem] text-white/75">
                <li>Head Spa Simples</li>
                <li>Head Spa Plus</li>
                <li>Head Spa Premium</li>
                <li>Massagem Relaxante</li>
                <li>Massagem Terapêutica</li>
                <li>Drenagem Linfática</li>
                <li>Pacotes de massagens</li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-sm font-semibold tracking-[0.16em] text-white/60 uppercase">Contato</p>
              <div className="mt-5 space-y-4 text-[0.94rem] text-white/75">
                <p className="flex items-start gap-3">
                  <span className="mt-0.5 text-[#B9D1A9]"><Icon name="pin" className="h-4 w-4" /></span>
                  <span>Sapucaia do Sul — RS</span>
                </p>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition hover:text-white">
                  <span className="mt-0.5 text-[#B9D1A9]"><Icon name="instagram" className="h-4 w-4" /></span>
                  <span>@spa_thiellymoura</span>
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition hover:text-white">
                  <span className="mt-0.5 text-[#B9D1A9]"><Icon name="whatsapp" className="h-4 w-4" /></span>
                  <span>Agendar pelo WhatsApp</span>
                </a>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Agendar meu horário
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-sm text-white/50 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} SPA Thielly Moura. Todos os direitos reservados.</p>
            <p className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#A9C49A]" />
              Feito com carinho para o seu bem-estar.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-full bg-[#5F8F5B] px-4 py-4 text-white shadow-[0_12px_30px_rgba(63,90,54,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4F7E4C] sm:px-5"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
        <span className="hidden text-sm font-semibold sm:inline">Agendar</span>
        <span className="pointer-events-none absolute right-0 bottom-full mb-3 hidden w-max rounded-full bg-[#3D3A35] px-3 py-1.5 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100 md:block">
          Vamos agendar seu momento? 💚
        </span>
      </a>
    </div>
  );
}
