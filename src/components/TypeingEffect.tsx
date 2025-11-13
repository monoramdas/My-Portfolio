import { useEffect, useState } from 'react';

const TypingEffect = ({ texts, speed = 100, pause = 1500 }: { texts: string[]; speed?: number; pause?: number }) => {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index % texts.length];
    let timer: any;

    if (isDeleting) {
      timer = setTimeout(() => setText(current.substring(0, text.length - 1)), speed / 2);
      if (text === '') setIsDeleting(false), setIndex((prev) => (prev + 1) % texts.length);
    } else {
      timer = setTimeout(() => setText(current.substring(0, text.length + 1)), speed);
      if (text === current) setTimeout(() => setIsDeleting(true), pause);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, index, texts, speed, pause]);

  return (
    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-400 bg-clip-text text-transparent">
      {text}
      <span className="border-r-2 border-cyan-400 animate-pulse ml-1" />
    </span>
  );
};

export default TypingEffect;
