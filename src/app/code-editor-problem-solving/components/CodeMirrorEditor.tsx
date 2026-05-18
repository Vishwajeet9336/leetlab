'use client';

import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import type { Language } from './ProblemLayout';

interface CodeMirrorEditorProps {
  language: Language;
  code: string;
  onChange: (val: string) => void;
}

const langExtension = (lang: Language) => {
  if (lang === 'python') return python();
  if (lang === 'cpp' || lang === 'java') return cpp();
  return javascript({ jsx: false, typescript: false });
};

const customTheme = EditorView.theme({
  '&': {
    height: '100%',
    fontSize: '13px',
    backgroundColor: '#0D0D0D',
  },
  '.cm-scroller': {
    fontFamily: 'var(--font-mono), JetBrains Mono, monospace',
    lineHeight: '1.7',
    overflow: 'auto',
    height: '100%',
  },
  '.cm-content': {
    padding: '12px 0',
    caretColor: '#F97316',
  },
  '.cm-cursor': {
    borderLeftColor: '#F97316',
  },
  '.cm-selectionBackground': {
    backgroundColor: 'rgba(249, 115, 22, 0.2) !important',
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'rgba(249, 115, 22, 0.05)',
  },
  '.cm-activeLine': {
    backgroundColor: 'rgba(249, 115, 22, 0.04)',
  },
  '.cm-gutters': {
    backgroundColor: '#0D0D0D',
    borderRight: '1px solid #262626',
    color: '#4A4A4A',
  },
  '.cm-lineNumbers .cm-gutterElement': {
    paddingLeft: '8px',
    paddingRight: '12px',
    minWidth: '40px',
  },
  '&.cm-focused .cm-selectionBackground': {
    backgroundColor: 'rgba(249, 115, 22, 0.2) !important',
  },
});

export default function CodeMirrorEditor({ language, code, onChange }: CodeMirrorEditorProps) {
  return (
    <div className="h-full overflow-hidden">
      <CodeMirror
        value={code}
        height="100%"
        theme={oneDark}
        extensions={[langExtension(language), customTheme]}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          dropCursor: false,
          allowMultipleSelections: false,
          indentOnInput: true,
          syntaxHighlighting: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          highlightActiveLine: true,
          highlightActiveLineGutter: true,
          tabSize: 4,
        }}
      />
    </div>
  );
}