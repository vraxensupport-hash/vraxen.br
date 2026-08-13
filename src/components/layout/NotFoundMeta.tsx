'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/* Linhas de metadado do 404. Ficam num client component porque a rota
   tentada e a hora só existem no navegador — o resto da página segue
   sendo server component. */
export function NotFoundMeta() {
  const pathname = usePathname();
  const [hora, setHora] = useState('--:--');

  useEffect(() => {
    const tick = () =>
      setHora(
        new Intl.DateTimeFormat('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'America/Boa_Vista',
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const linhas: [string, string][] = [
    ['Status', '404 · NOT FOUND'],
    ['Rota', pathname || '/'],
    ['Servidor', 'Boa Vista, RR'],
    ['Hora local', `${hora} BRT`],
  ];

  return (
    <dl className="w-full border-t border-white/[0.08]">
      {linhas.map(([rotulo, valor]) => (
        <div
          key={rotulo}
          className="flex items-baseline justify-between gap-6 border-b border-white/[0.08] py-3"
        >
          <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-soft/40">
            {rotulo}
          </dt>
          <dd className="truncate font-mono text-[11px] tabular-nums text-paper-soft/80">
            {valor}
          </dd>
        </div>
      ))}
    </dl>
  );
}
