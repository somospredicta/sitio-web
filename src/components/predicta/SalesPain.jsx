import React from 'react';
import { Check } from 'lucide-react';
import Revelar, { estilo } from './nuevo/Revelar';

const rows = [
    {
        pain: 'Una ley cambia tus costos y te enterás cuando ya salió en el Boletín Oficial.',
        solution: 'La agenda sigue los proyectos que te tocan desde que entran en comisión: fecha, estado y en qué etapa están.',
    },
    {
        pain: 'Leés diez noticias por día y ninguna te dice si algo cambia para tu empresa.',
        solution: 'Cruzamos cada hecho con tu sector, tu tamaño, tu provincia y tus mercados. Ves solo lo que te toca, y por qué.',
    },
    {
        pain: 'Todos coinciden en que el contexto es difícil, pero nadie te dice cuánto pesa en tu negocio.',
        solution: 'Tu exposición en un número del 1 al 5, con el semáforo de cada frente y el dato con fuente que lo explica.',
    },
    {
        pain: 'Cambian las reglas y tenés que decidir antes de saber cómo termina.',
        solution: 'Para cada hecho, tres escenarios (optimista, intermedio y pesimista) y qué conviene preparar en cada uno.',
    },
];

export default function SalesPain() {
    return (
        <section className={estilo.seccion}>
            <div className={estilo.contenedor}>
                <Revelar className="max-w-3xl">
                    <p className={estilo.eyebrow}>Para qué sirve Predicta</p>
                    <h2 className={`${estilo.titulo} mt-5`}>Decisiones que hoy se toman a ciegas</h2>
                </Revelar>

                <div className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5">
                    {rows.map((row, i) => (
                        <Revelar key={i} retraso={i * 0.08}>
                            <div className={`${estilo.tarjeta} h-full p-7 md:p-8 flex flex-col`}>
                                <p className="font-funnel text-[20px] md:text-[22px] leading-snug text-[#FEFEFE]/90 pb-6 border-b border-white/10">{row.pain}</p>
                                <div className="mt-auto pt-6 flex items-start gap-3">
                                    <span className="mt-0.5 w-6 h-6 rounded-full bg-[#0059FF] flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-white" />
                                    </span>
                                    <p className="font-google-sans text-[15px] leading-relaxed text-[#D6DEF5]">{row.solution}</p>
                                </div>
                            </div>
                        </Revelar>
                    ))}
                </div>
            </div>
        </section>
    );
}
