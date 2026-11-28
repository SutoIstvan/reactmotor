'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    CatalogMotorCard,
    type MotorData,
} from '@/components/catalog/catalog-motor-card';

interface RecommendedMotorcyclesSectionProps {
    content?: Record<string, string>;
    motors?: MotorData[];
}

export function RecommendedMotorcyclesSection({ content, motors = [] }: RecommendedMotorcyclesSectionProps = {}) {
    return (
        <section id="recommended-section" className="relative z-20 pb-16 sm:pb-20 bg-background/50">
            {/* Ambient background glow accents */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-teal/5 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-coral/5 blur-3xl" />
            </div>

            <div className="container mx-auto px-6 lg:px-12">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >
                    <span className="bg-muted text-muted-foreground mb-4 inline-block rounded-full px-4 py-1.5 text-sm font-medium">
                        {content?.badge ?? 'Ajánlott motorok'}
                    </span>
                    <h2 className="text-foreground mb-6 text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
                        {content?.title ?? 'Kiemelt ajánlataink és'}{' '}
                        <span className="text-teal">
                            {content?.title_highlight ?? 'motorkerékpárjaink'}
                        </span>
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        {content?.subtitle ??
                            'Gondosan átvizsgált, prémium állapotú motorkerékpárok azonnal elvihető szaloni raktárkészletünkből, teljes körű garanciával.'}
                    </p>
                </motion.div>

                {/* Catalog Motorcycle Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {motors.slice(0, 4).map((motor, index) => (
                        <CatalogMotorCard
                            key={motor.id}
                            motor={motor}
                            priority={index < 4}
                            layout="grid"
                        />
                    ))}
                </div>

                {/* Bottom Center Action: View all motorcycles */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-12 flex flex-col items-center justify-center gap-3 text-center"
                >
                    <Button
                        type="button"
                        size="lg"
                        onClick={() => router.visit('/motorok')}
                        className="bg-foreground text-background hover:bg-foreground/90 group shadow-foreground/10 hover:shadow-foreground/15 cursor-pointer px-8 shadow-lg transition-all hover:shadow-xl"
                    >
                        <span>
                            {content?.button_view_all ?? 'Összes motorkerékpár megtekintése'}
                        </span>
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
