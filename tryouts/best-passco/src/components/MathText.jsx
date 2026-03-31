import React from 'react';
import { MathJax } from 'better-react-mathjax';

export default function MathText({ text, block = false, className }) {
  if (!text) return null;

  const content = String(text);


  return (
    <MathJax inline={!block} dynamic className={className}>
      <span dangerouslySetInnerHTML={{ __html: content }} />
    </MathJax>
  );
}
