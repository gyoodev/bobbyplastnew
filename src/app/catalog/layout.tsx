import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Официален Каталог 2026 | BobbyPlast PVC и Алуминиева Дограма',
  description: 'Разгледайте онлайн или изтеглете официалния продуктов каталог на BobbyPlast за 2026 г. с пълни технически спецификации на немски PVC и алуминиеви системи Schüco, Aluplast, Profilink и Alumil.',
  openGraph: {
    title: 'Официален Архитектурен Каталог 2026 | BobbyPlast',
    description: 'Разгледайте пълната гама от PVC и алуминиеви профилни системи, архитектурни детайли, стъклопакети и обков с немско качество.',
  },
};

export default function CatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
