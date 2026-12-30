import { createContext, use, useState } from 'react';

type TextSize = 'normal' | 'large';

// 1. create: the default is for readers with no provider above
const TextSizeContext = createContext<TextSize>('normal');

function Notice({ text }: { text: string }) {
  // 3. read: the value from the nearest provider above
  const size = use(TextSizeContext);
  return (
    <li className={size === 'large' ? 'text-2xl' : 'text-base'}>
      {text}
    </li>
  );
}

// passes nothing about text size
function NoticeList() {
  return (
    <ul>
      <Notice text="Parents' meeting: Friday, 2 pm" />
      <Notice text="Sports day: bring a packed lunch" />
    </ul>
  );
}

export function NoticeBoard() {
  const [size, setSize] = useState<TextSize>('normal');
  const next = size === 'large' ? 'normal' : 'large';
  return (
    <section className="mt-6">
      <button type="button" onClick={() => setSize(next)}>
        Large text: {size === 'large' ? 'on' : 'off'}
      </button>
      {/* 2. provide: everything inside can read size */}
      <TextSizeContext value={size}>
        <NoticeList />
      </TextSizeContext>
    </section>
  );
}
