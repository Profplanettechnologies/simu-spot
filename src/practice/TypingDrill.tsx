import { useRef, useState } from 'react';

export function TypingDrill() {
  const inputRef = useRef<HTMLInputElement>(null);
  // when Start was clicked: never shown, so not state
  const startedAt = useRef(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState('');

  function handleStart() {
    setText('');
    setResult('');
    startedAt.current = Date.now();
    inputRef.current?.focus();
  }

  function handleStop() {
    const seconds = (Date.now() - startedAt.current) / 1000;
    const words = text.split(' ').filter((w) => w !== '').length;
    setResult(`${words} words in ${seconds.toFixed(1)} seconds`);
  }

  return (
    <section>
      <p>Type: Karibu Isiolo, mji wa ngamia</p>
      <label htmlFor="drill" className="sr-only">Your typing</label>
      <input id="drill" ref={inputRef} value={text}
        onChange={(e) => setText(e.target.value)} />
      <button type="button" onClick={handleStart}>Start</button>{' '}
      <button type="button" onClick={handleStop}>Stop</button>
      <p role="status">{result}</p>
    </section>
  );
}
