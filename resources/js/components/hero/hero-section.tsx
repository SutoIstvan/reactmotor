'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Bike, Play, ShieldCheck, Star } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { register } from '@/routes';
import type { Testimonial } from '@/components/testimonials/testimonials-section';

// Magnetic floating stat card with parallax
function FloatingStatCard({
  position,
  label,
  value,
  subtext,
  icon: Icon,
  color,
  delay,
}: {
  position: 'top-left' | 'bottom-right';
  label: string;
  value: string;
  subtext: string;
  icon: typeof Bike;
  color: 'teal' | 'coral';
  delay: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Inverse parallax - cards drift opposite to cursor
  const cardX = useTransform(x, [-200, 200], [15, -15]);
  const cardY = useTransform(y, [-200, 200], [10, -10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const positionClasses = {
    'top-left': 'top-10 -left-4 lg:left-0',
    'bottom-right': 'bottom-20 -right-4 lg:right-0',
  };

  const colorClasses = {
    teal: 'text-teal',
    coral: 'text-coral',
  };

  return (
    <motion.div
      ref={cardRef}
      className={`absolute ${positionClasses[position]} bg-card/80 border-border/50 shadow-foreground/5 z-20 rounded-xl border p-4 shadow-lg backdrop-blur-sm`}
      initial={{ opacity: 0, x: position === 'top-left' ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay,
        duration: 0.6,
        type: 'spring',
        stiffness: 100,
      }}
      style={{ x: cardX, y: cardY }}
    >
      {/* Sine wave bobbing */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: position === 'top-left' ? 0 : 0.5,
        }}
      >
        <div className="flex items-center gap-3">
          <div className="bg-teal/10 text-teal flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <div className="text-muted-foreground mb-1 text-xs font-medium tracking-wide uppercase">
              {label}
            </div>
            <div
              className={`text-2xl font-bold ${colorClasses[color]} tracking-tight`}
            >
              {value}
            </div>
            <div className="text-muted-foreground text-xs">{subtext}</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const heroBackgroundImage =
  'https://vexora-nextjs.vercel.app/images/hero/bg-1.png';
// const heroBackgroundImage = "https://www.markamotor.hu/assets/images/banner-background.png"
// const heroBackgroundImage = "bg.png"

const heroSlides = [
  'img/moto-1.png',
  'img/moto-4.png',
  'img/moto-3.png',
];

interface HeroSectionProps {
  content?: Record<string, string>;
  testimonials?: Testimonial[];
  motorCount?: number;
}

const defaultHeroTestimonials: Testimonial[] = [
  { name: 'Kovács Bence', quote: '', rating: 5, date: '', image: null },
  {
    name: 'Tóth Gábor',
    quote: '',
    rating: 5,
    date: '',
    image:
      'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: 'Németh Zoltán',
    quote: '',
    rating: 5,
    date: '',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: 'Szabó Balázs',
    quote: '',
    rating: 5,
    date: '',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || 'M';
}

const avatarBgColors = [
  'bg-amber-600 text-white',
  'bg-teal text-white',
  'bg-coral text-white',
  'bg-indigo-600 text-white',
];

export function HeroSection({ content, testimonials, motorCount = 0 }: HeroSectionProps = {}) {
  const list =
    testimonials && testimonials.length > 0
      ? testimonials
      : defaultHeroTestimonials;
  const firstFour = list.slice(0, 4);
  const totalComments =
    testimonials && testimonials.length > 0 ? testimonials.length : 12;

  const displayCount = content?.reviews_count || `${totalComments}+`;
  const displayLabel = content?.reviews_label || 'elégedett motoros véleménye';
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'previous'>(
    'next',
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSlideDirection('next');
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      className="bg-background relative flex min-h-[700px] items-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to bottom, color-mix(in srgb, var(--background) 10%, transparent), color-mix(in srgb, var(--background) 55%, transparent)), url(${heroBackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Ultra-thin dotted grid with radial mask */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%, transparent 0%, color-mix(in srgb, var(--background) 15%, transparent) 90%),
            radial-gradient(circle, color-mix(in srgb, var(--foreground) 8%, transparent) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '100% 100%, 40px 40px',
        }}
      />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid min-h-[700px] items-center gap-12 pt-24 lg:grid-cols-5 lg:gap-8">
          {/* Left content - 2 columns */}
          <div className="relative z-10 space-y-8 lg:col-span-2">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="bg-teal/10 text-teal border-teal/20 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="bg-teal absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                  <span className="bg-teal relative inline-flex h-2 w-2 rounded-full" />
                </span>
                {content?.badge ?? 'Üdvözöljük honlapunkon!'}
              </span>
            </motion.div>

            {/* Headline with tighter letter-spacing */}
            <motion.h1
              className="text-foreground text-4xl leading-[1.1] font-bold text-balance md:text-5xl lg:text-5xl"
              style={{ letterSpacing: '-0.05em' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {content?.title ?? 'Találd meg a hozzád illő'}{' '}
              <span className="relative inline-block">
                {/* Gradient text with glow */}
                <span
                  className="from-teal relative z-10 bg-gradient-to-r to-red-400 bg-clip-text text-transparent"
                  style={{
                    textShadow:
                      '0 0 40px hsl(0 72% 56% / 0.3)',
                  }}
                >
                  {content?.title_highlight ?? 'motort!'}
                </span>
                {/* Underline highlight */}
                <motion.span
                  className="from-teal/20 absolute bottom-1 left-0 -z-0 h-3 w-full rounded-sm bg-gradient-to-r to-red-400/20"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  style={{ originX: 0 }}
                />
              </span>{' '}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-muted-foreground max-w-xl text-lg leading-relaxed md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {content?.subtitle ??
                'Vállalkozásunk használt nagy motorokkal, új robogókkal, teljes körű szerviz, műszaki és eredetiség vizsga, biztosítás, átírás lebonyolításával várja ügyfeleit!'}
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button
                asChild
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 group shadow-foreground/10 hover:shadow-foreground/15 px-8 shadow-lg transition-all hover:shadow-xl"
              >
                <Link href={register()}>
                  {content?.button_primary ?? 'Részletek'}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-border hover:bg-muted group hover:border-teal/30 bg-transparent transition-all"
              >
                <a href="#features">
                  <Play className="mr-2 h-4 w-4" />
                  {content?.button_secondary ?? 'Elérhetőségek'}
                </a>
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              className="pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a
                href="#testimonials"
                className="group inline-flex items-center gap-4 transition-transform hover:scale-[1.02]"
              >
                <div className="flex -space-x-2.5">
                  {firstFour.map((t, i) => (
                    <motion.div
                      key={t.id ?? t.name ?? i}
                      className="border-background relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 shadow-xs"
                      title={t.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.6 + i * 0.1,
                        type: 'spring',
                      }}
                    >
                      {t.image ? (
                        <img
                          src={t.image}
                          alt={t.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          className={`flex h-full w-full items-center justify-center text-[11px] font-bold ${
                            avatarBgColors[i % avatarBgColors.length]
                          }`}
                        >
                          {getInitials(t.name)}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="text-sm leading-tight">
                  <div className="flex items-center gap-1.5 font-bold text-foreground">
                    <span>{displayCount}</span>
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3 w-3 fill-amber-400 stroke-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground text-xs transition-colors">
                    {displayLabel}
                  </span>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right content - Slider - 3 columns */}
          <motion.div
            className="relative lg:col-span-3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative mx-auto aspect-square max-w-[650px]">
              <div className="relative flex h-full min-h-[420px] items-center justify-center overflow-hidden rounded-3xl p-8">
                <AnimatePresence
                  initial={false}
                  mode="sync"
                  custom={slideDirection}
                >
                  <motion.img
                    key={heroSlides[activeSlide]}
                    src={heroSlides[activeSlide]}
                    alt={`Data infrastructure illustration ${activeSlide + 1}`}
                    custom={slideDirection}
                    initial={{
                      x:
                        slideDirection === 'next'
                          ? '100%'
                          : '-100%',
                    }}
                    animate={{ x: 0 }}
                    exit={{
                      x:
                        slideDirection === 'next'
                          ? '-100%'
                          : '100%',
                    }}
                    transition={{
                      duration: 0.7,
                      ease: 'easeInOut',
                    }}
                    className="absolute max-h-[100%] w-auto max-w-[100%] object-contain"
                  />
                </AnimatePresence>
                <div className="bg-background/70 absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full px-3 py-2 backdrop-blur-sm">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide}
                      type="button"
                      aria-label={`Show slide ${index + 1}`}
                      aria-current={activeSlide === index}
                      onClick={() => {
                        setSlideDirection(
                          index > activeSlide
                            ? 'next'
                            : 'previous',
                        );
                        setActiveSlide(index);
                      }}
                      className={`h-2 cursor-pointer rounded-full transition-all ${activeSlide === index
                        ? 'bg-teal w-6'
                        : 'bg-muted-foreground/50 w-2'
                        }`}
                    />
                  ))}
                </div>
              </div>

              {/* Magnetic Floating stat cards with parallax */}
              <FloatingStatCard
                position="top-left"
                label="100% Megbízhatóság"
                value=""
                subtext="Hivatalos szervizháttér"
                icon={ShieldCheck}
                color="teal"
                delay={1.5}
              />

              <FloatingStatCard
                position="bottom-right"
                label={motorCount.toLocaleString('hu-HU') + " motor"}
                value=""
                subtext=" az üzletben"
                icon={Bike}
                color="coral"
                delay={1.8}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="from-background absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t to-transparent" />
    </section>
  );
}
