import { Head } from '@inertiajs/react';
import { Navbar } from '@/components/navbar/navbar';
import { RecommendedMotorcyclesSection } from '@/components/motorcycles/recommended-motorcycles';
import { Footer } from '@/components/footer/footer';
import type { MotorData } from '@/components/catalog/catalog-motor-card';

interface AboutProps {
    motors?: MotorData[];
}

export default function About({ motors = [] }: AboutProps) {
    return (
        <>
            <Head title="Motorbérlés | Márka Motor">
                <meta
                    name="description"
                    content="Tekintse meg a bérelhető motorok bemutató kínálatát."
                />
            </Head>
            <main className="bg-background text-foreground relative flex min-h-screen flex-col justify-between overflow-x-hidden">
                <Navbar />
                <div className="flex-1 pt-24 pb-12 lg:pt-32 lg:pb-20">
                    <RecommendedMotorcyclesSection
                        motors={motors}
                        content={{
                            badge: 'Motorbérlés',
                            title: 'Válaszd ki a következő',
                            title_highlight: 'motorod',
                            subtitle:
                                'Tekintsd meg a motorbérléshez összeállított kínálatunkat. Ez az oldal jelenleg bemutató jellegű; az online bérlés hamarosan érkezik.',
                            button_view_all: 'Összes motor megtekintése',
                        }}
                    />
                </div>
                <Footer />
            </main>
        </>
    );
}
