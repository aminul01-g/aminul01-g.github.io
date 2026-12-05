import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

export interface OgCardProps {
  eyebrow: string;
  title: string;
  stat?: { value: string; label: string } | null;
  footerLeft?: string;
  index?: string;
}

const ACCENT = '#ff7a5c';
const INK = '#f4f1e8';
const MUTED = '#9a958c';
const BG = '#0c0c0d';
const HAIR = '#26262a';

const fontDir = path.join(process.cwd(), 'src/assets/fonts');

let fontsPromise: Promise<
  { name: string; data: Buffer; weight: 400 | 500; style: 'normal' }[]
> | null = null;

const loadFonts = () => {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      fs.readFile(path.join(fontDir, 'Inter-var.ttf')),
      fs.readFile(path.join(fontDir, 'InstrumentSerif-Regular.ttf')),
      fs.readFile(path.join(fontDir, 'JetBrainsMono-var.ttf')),
    ]).then(([inter, instrument, mono]) => [
      { name: 'Inter', data: inter, weight: 400 as const, style: 'normal' as const },
      {
        name: 'Instrument Serif',
        data: instrument,
        weight: 400 as const,
        style: 'normal' as const,
      },
      { name: 'JetBrains Mono', data: mono, weight: 500 as const, style: 'normal' as const },
    ]);
  }
  return fontsPromise;
};

const titleSize = (title: string) => {
  const length = title.length;
  if (length <= 30) return 82;
  if (length <= 55) return 70;
  if (length <= 80) return 60;
  return 52;
};

const row = (style: Record<string, unknown>, children: unknown[]) => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

const span = (style: Record<string, unknown>, children: unknown) => ({
  type: 'span',
  props: { style, children },
});

export async function renderOgCard(props: OgCardProps): Promise<Uint8Array> {
  const { eyebrow, title, stat, footerLeft = 'Portfolio', index = '01' } = props;
  const fonts = await loadFonts();

  const card = row(
    {
      width: '1200px',
      height: '630px',
      boxSizing: 'border-box',
      flexDirection: 'column',
      backgroundColor: BG,
      padding: '64px',
      position: 'relative',
      fontFamily: 'Inter',
    },
    [
      row(
        {
          position: 'absolute',
          inset: '0px',
          backgroundImage:
            'radial-gradient(circle at 88% 8%, rgba(255,122,92,0.18), rgba(12,12,13,0) 46%), linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0) 26%)',
        },
        []
      ),
      row(
        {
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'JetBrains Mono',
          fontSize: '17px',
          letterSpacing: '2.2px',
          textTransform: 'uppercase',
          color: MUTED,
          flexShrink: 0,
        },
        [span({}, 'Md Aminul Islam Bhuiyan Amin'), span({ color: ACCENT }, eyebrow)]
      ),
      row(
        {
          flexDirection: 'column',
          justifyContent: 'center',
          flex: '1',
          minHeight: '0px',
          gap: '24px',
          paddingTop: '18px',
          paddingBottom: '18px',
        },
        [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                fontFamily: 'Instrument Serif',
                fontSize: `${titleSize(title)}px`,
                lineHeight: 1.05,
                color: INK,
                letterSpacing: '-0.4px',
                lineClamp: 3,
                overflow: 'hidden',
              },
              children: title,
            },
          },
          stat
            ? row({ alignItems: 'flex-end', gap: '16px', flexShrink: 0 }, [
                span(
                  {
                    fontFamily: 'Instrument Serif',
                    fontSize: '52px',
                    lineHeight: 1,
                    color: ACCENT,
                  },
                  stat.value
                ),
                span(
                  {
                    fontFamily: 'JetBrains Mono',
                    fontSize: '16px',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    color: MUTED,
                    paddingBottom: '5px',
                  },
                  stat.label
                ),
              ])
            : null,
        ].filter(Boolean)
      ),
      row(
        {
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${HAIR}`,
          paddingTop: '20px',
          fontFamily: 'JetBrains Mono',
          fontSize: '15px',
          letterSpacing: '1.3px',
          textTransform: 'uppercase',
          color: MUTED,
          flexShrink: 0,
        },
        [
          span({}, footerLeft),
          row({ gap: '26px', alignItems: 'center' }, [
            span({}, 'aminul01-g.github.io'),
            span({ color: ACCENT }, index),
          ]),
        ]
      ),
    ]
  );

  const svg = await satori(card as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts,
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return png;
}
