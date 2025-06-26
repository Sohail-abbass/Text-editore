import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import Blockquote from '@tiptap/extension-blockquote';

import {
  FaBold,
  FaItalic,
  FaLink,
  FaImage,
  FaListUl,
  FaListOl,
  FaEraser,
  FaUnderline,
  FaCode,
  FaQuoteRight,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaHighlighter,
} from 'react-icons/fa';

import './editor.css';

function Editor({ content, setContent }) {
  const FixedSizeImage = Image.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        width: {
          default: '300',
          renderHTML: attributes => ({ width: attributes.width }),
        },
        height: {
          default: '300',
          renderHTML: attributes => ({ height: attributes.height }),
        },
        style: {
          default: 'border-radius: 50%; object-fit: cover;',
          renderHTML: attributes => ({ style: attributes.style }),
        },
      };
    },
  });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ history: false }),
      Link.configure({ openOnClick: true }),
      FixedSizeImage,
      Underline,
      Highlight,
      Blockquote,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({
        placeholder: ({ node }) =>
          node.type.name === 'heading'
            ? 'Enter title...'
            : 'Start writing your article...',
      }),
    ],
    content: content?.title || content?.content
      ? `<h1>${content.title}</h1>${content.content}`
      : '<h1></h1><p></p>',
    onUpdate({ editor }) {
      const html = editor.getHTML();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const blocks = Array.from(doc.body.children);
      const title = blocks[0]?.textContent || '';
      const contentHTML = blocks.slice(1).map(node => node.outerHTML).join('');
      setContent({ title, content: contentHTML });
    },
  });

  useEffect(() => {
    return () => editor?.destroy();
  }, [editor]);

  if (!editor) return <p>Loading editor...</p>;

  return (
    <div className="editor-container">
      <div className="toolbar">
        <button onClick={() => editor.chain().focus().toggleBold().run()} title="Bold"><FaBold /></button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} title="Italic"><FaItalic /></button>
        <button onClick={() => editor.chain().focus().toggleUnderline().run()} title="Underline"><FaUnderline /></button>
        <button onClick={() => editor.chain().focus().toggleHighlight().run()} title="Highlight"><FaHighlighter /></button>
        <button onClick={() => editor.chain().focus().toggleCodeBlock().run()} title="Code Block"><FaCode /></button>
        <button onClick={() => editor.chain().focus().toggleBlockquote().run()} title="Blockquote"><FaQuoteRight /></button>
        <button onClick={() => editor.chain().focus().setTextAlign('left').run()} title="Align Left"><FaAlignLeft /></button>
        <button onClick={() => editor.chain().focus().setTextAlign('center').run()} title="Align Center"><FaAlignCenter /></button>
        <button onClick={() => editor.chain().focus().setTextAlign('right').run()} title="Align Right"><FaAlignRight /></button>
        <button onClick={() => {
          const url = prompt('Enter URL');
          if (url) editor.chain().focus().setLink({ href: url }).run();
        }} title="Insert Link"><FaLink /></button>
        <button onClick={() => {
          const url = prompt('Enter Image URL');
          if (url) editor.chain().focus().setImage({ src: url }).run();
        }} title="Insert Image"><FaImage /></button>
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} title="Bullet List"><FaListUl /></button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} title="Numbered List"><FaListOl /></button>
        <button onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} title="Clear All"><FaEraser /></button>
      </div>

      <EditorContent editor={editor} className="tiptap-editor" />

    </div>
  );
}

export default Editor;
