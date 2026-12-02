'use client';
import { useEffect, useState } from 'react';
import { day as homeDay } from '@/data/sitting';
import { img, type ImageKey } from '@/data/images';
import { H2, Kicker, Rise, Wrap, prefersReducedMotion, useInView } from '../ui';

type Props = {
  kicker?: string;
  title?: string;
  intro?: string;
  items?: [string, string, string, ImageKey][]; // [time, title, text, image]; defaults to the home page sitting
  steps?: boolean; // first field is a step number, not a time
};

export default function Day({
  kicker = 'A sitting, hour by hour',
  title = 'What happens on exam day.',
  intro = 'A three-hour paper at one of our centres. Timings are typical and vary by awarding body.',
  items,
  steps,
}: Props) {
  const day = items ?? homeDay;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, seen] = useInView<HTMLElement>(0.3);

  useEffect(() => {
    if (!seen || !auto || prefersReducedMotion()) return;
    const id = setInterval(() => setActive((x) => (x + 1) % day.length), 4200);
    return () => clearInterval(id);
  }, [seen, auto, day.length]);

  const [time, head, text] = day[active];
  return (
    <section id="day" ref={ref} className="bg-navy py-24 text-white md:py-32">
      <Wrap>
        <Rise className="max-w-[720px]">
          <Kicker light>{kicker}</Kicker>
          <H2>{title}</H2>
          <p className="mt-4 text-[16px] text-white/70">{intro}</p>
        </Rise>
        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[360px_1fr] lg:gap-10">
          <ol className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:block lg:overflow-visible lg:pb-0">
            {day.map(([t, h], n) => (
              <li key={t} className="flex-none">
                <button onClick={() => { setActive(n); setAuto(false); }}
                  aria-label={h} className={`group flex items-baseline rounded-full border px-4 py-2 text-left transition-colors lg:w-full lg:gap-5 lg:rounded-none lg:border-0 lg:border-l-[3px] lg:py-3.5 lg:pl-5 ${n === active ? 'border-sky bg-white/[.06]' : 'border-white/15 hover:border-white/40'}`}>
                  <span className={`${steps ? 'lg:w-8' : 'lg:w-[72px]'} flex-none text-[14px] font-semibold tabular-nums ${n === active ? 'text-sky' : 'text-white/70'}`}>{t}</span>
                  <span className={`hidden font-serif text-[18px] lg:inline ${n === active ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>{h}</span>
                </button>
              </li>
            ))}
          </ol>
          <div>
            <div className="relative h-[240px] overflow-hidden sm:h-[300px] md:h-[420px]">
              {day.map(([t, h, , image], n) => (
                <img loading="lazy" decoding="async" key={t} src={img(image)} alt={h} className="absolute inset-0 h-full w-full object-cover"
                  style={{ opacity: n === active ? 1 : 0, transition: 'opacity .8s ease', filter: 'saturate(.9)' }} />
              ))}
              <div className="absolute left-0 top-0 bg-sky px-4 py-2 text-[15px] font-semibold text-navy tabular-nums">{steps ? `Step ${time} of ${day.length}` : time}</div>
            </div>
            <div key={active} className="swap mt-6 max-w-[620px]" aria-live="polite">
              <h3 className="font-serif text-[20px]">{head}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-white/85">{text}</p>
            </div>
            <div className="mt-6 h-[2px] bg-white/15"><div className="h-full bg-sky transition-all duration-500" style={{ width: `${((active + 1) / day.length) * 100}%` }} /></div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
