'use client';

import * as React from 'react';
import {
  Folder,
  FolderOpen,
  File,
  FileText,
  FileCode,
  FileJson,
  FileImage,
  FileCog,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────────
   Árvore de arquivos com realce que segue o mouse.

   Duas correções em relação ao componente original:

   1. Ele usava tokens do shadcn que NÃO existem no tailwind.config deste
      projeto: `border-border`, `bg-accent/55`, `border-accent/45`. Classe
      inexistente no Tailwind não erra, ela some — as bordas e o realce
      simplesmente não apareceriam. Trocados pelos tokens da marca.
   2. `size-4.5` não existe na escala padrão do Tailwind 3 (não há 4.5 em
      spacing), então os ícones ficariam sem tamanho. Viraram size-[1.125rem].
   ──────────────────────────────────────────────────────────── */

export type FileTreeElement = {
  id: string;
  name: string;
  /** Omita ou use "file" para folha; "folder" vira galho recolhível. */
  type?: 'folder' | 'file';
  children?: FileTreeElement[];
  /** Ícone próprio (recebe `className`). */
  icon?: React.ComponentType<{ className?: string }>;
  /** Pinta o item com a cor de destaque. */
  highlight?: boolean;
  /** Se a pasta começa aberta. */
  defaultOpen?: boolean;
};

type HighlightBounds = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type FileTreeCtx = {
  highlightColor: string;
  indentSize: number;
  showIcons: boolean;
  defaultOpenIds: Set<string>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  highlightBounds: HighlightBounds | null;
  setHighlightBounds: React.Dispatch<React.SetStateAction<HighlightBounds | null>>;
};

const FileTreeContext = React.createContext<FileTreeCtx | null>(null);

function useFileTree() {
  const context = React.useContext(FileTreeContext);
  if (!context) throw new Error('Componentes de árvore precisam estar dentro de <FileTree />');
  return context;
}

type FolderCtx = { isOpen: boolean; toggle: () => void };
const FolderContext = React.createContext<FolderCtx | null>(null);

function useFolder() {
  const context = React.useContext(FolderContext);
  if (!context) throw new Error('Componentes de pasta precisam estar dentro de um item de pasta');
  return context;
}

const EXT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  tsx: FileCode,
  ts: FileCode,
  jsx: FileCode,
  js: FileCode,
  json: FileJson,
  md: FileText,
  mdx: FileText,
  png: FileImage,
  jpg: FileImage,
  jpeg: FileImage,
  svg: FileImage,
  webp: FileImage,
  config: FileCog,
  toml: FileCog,
  yaml: FileCog,
  yml: FileCog,
  env: FileCog,
};

function resolveFileIcon(
  name: string,
  custom?: React.ComponentType<{ className?: string }>
): React.ComponentType<{ className?: string }> {
  if (custom) return custom;
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  return EXT_ICONS[ext] ?? File;
}

function FileTreeHoverHighlight({ className }: { className?: string }) {
  const { highlightBounds } = useFileTree();

  return (
    <AnimatePresence>
      {highlightBounds && (
        <motion.div
          className={className}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            top: highlightBounds.top,
            left: highlightBounds.left,
            width: highlightBounds.width,
            height: highlightBounds.height,
          }}
          exit={{ opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          style={{ position: 'absolute', pointerEvents: 'none', zIndex: 0 }}
        />
      )}
    </AnimatePresence>
  );
}

function useHighlightTarget() {
  const { containerRef, setHighlightBounds } = useFileTree();
  const ref = React.useRef<HTMLDivElement>(null);

  const onMouseEnter = React.useCallback(() => {
    const element = ref.current;
    const container = containerRef.current;
    if (!element || !container) return;

    const containerRect = container.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();

    setHighlightBounds({
      top: elementRect.top - containerRect.top,
      left: elementRect.left - containerRect.left,
      width: elementRect.width,
      height: elementRect.height,
    });
  }, [containerRef, setHighlightBounds]);

  return { ref, onMouseEnter };
}

function FolderIcon({
  closeIcon,
  openIcon,
}: {
  closeIcon: React.ReactNode;
  openIcon: React.ReactNode;
}) {
  const { isOpen } = useFolder();

  return (
    <span className="relative inline-flex size-[1.125rem] shrink-0">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={isOpen ? 'open' : 'close'}
          className="inline-flex"
          initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.5, opacity: 0, rotate: 15 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.8 }}
        >
          {isOpen ? openIcon : closeIcon}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FolderContent({ children }: { children: React.ReactNode }) {
  const { isOpen } = useFolder();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
          style={{ overflow: 'hidden' }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FileTreeFile({ node }: { node: FileTreeElement }) {
  const { highlightColor, showIcons } = useFileTree();
  const Icon = resolveFileIcon(node.name, node.icon);
  const highlightTarget = useHighlightTarget();

  return (
    <div
      ref={highlightTarget.ref}
      className="relative z-10"
      onMouseEnter={highlightTarget.onMouseEnter}
    >
      <div
        className="pointer-events-none flex items-center gap-2 p-2 text-paper-soft/70"
        style={node.highlight ? { color: highlightColor } : undefined}
      >
        {showIcons && (
          <span className="inline-flex shrink-0">
            <Icon className="size-[1.125rem]" />
          </span>
        )}
        <span className="font-mono text-[12px]">{node.name}</span>
      </div>
    </div>
  );
}

function FileTreeFolder({ node }: { node: FileTreeElement }) {
  const { defaultOpenIds, highlightColor, indentSize, showIcons } = useFileTree();
  const highlightTarget = useHighlightTarget();
  const [isOpen, setIsOpen] = React.useState(node.defaultOpen ?? defaultOpenIds.has(node.id));
  const toggle = React.useCallback(() => setIsOpen((open) => !open), []);

  return (
    <FolderContext.Provider value={{ isOpen, toggle }}>
      <div data-value={node.id} className="relative z-10">
        <button type="button" className="w-full text-start" onClick={toggle}>
          <div ref={highlightTarget.ref} onMouseEnter={highlightTarget.onMouseEnter}>
            <div className="pointer-events-none flex items-center gap-2 p-2 text-paper">
              {showIcons && (
                <FolderIcon
                  closeIcon={<Folder className="size-[1.125rem]" />}
                  openIcon={<FolderOpen className="size-[1.125rem]" />}
                />
              )}
              <span
                className="font-mono text-[12px]"
                style={node.highlight ? { color: highlightColor } : undefined}
              >
                {node.name}
              </span>
            </div>
          </div>
        </button>
        <div
          className="relative ml-6 before:absolute before:inset-y-0 before:-left-2 before:h-full before:w-px before:bg-ghost/[0.10]"
          style={indentSize !== 24 ? { marginLeft: indentSize } : undefined}
        >
          <FolderContent>
            {(node.children ?? []).map((child) => (
              <FileTreeNode key={child.id} node={child} />
            ))}
          </FolderContent>
        </div>
      </div>
    </FolderContext.Provider>
  );
}

function FileTreeNode({ node }: { node: FileTreeElement }) {
  if (node.type === 'folder') return <FileTreeFolder node={node} />;
  return <FileTreeFile node={node} />;
}

export type FileTreeProps = {
  elements: FileTreeElement[];
  className?: string;
  /** Cor dos itens com `highlight: true`. Padrão: o vermelho da marca. */
  highlightColor?: string;
  /** Recuo por nível, em px. Padrão 24. */
  indentSize?: number;
  showIcons?: boolean;
  defaultOpenIds?: string[];
};

export function FileTree({
  elements,
  className,
  highlightColor = 'rgb(239 6 6)',
  indentSize = 24,
  showIcons = true,
  defaultOpenIds = [],
}: FileTreeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [highlightBounds, setHighlightBounds] = React.useState<HighlightBounds | null>(null);
  const defaultOpenIdSet = React.useMemo(() => new Set(defaultOpenIds), [defaultOpenIds]);

  return (
    <FileTreeContext.Provider
      value={{
        highlightColor,
        indentSize,
        showIcons,
        defaultOpenIds: defaultOpenIdSet,
        containerRef,
        highlightBounds,
        setHighlightBounds,
      }}
    >
      <div className={cn('overflow-hidden rounded-xl border border-ghost/[0.08]', className)}>
        <div
          ref={containerRef}
          className="relative isolate w-full p-2"
          onMouseLeave={() => setHighlightBounds(null)}
        >
          <FileTreeHoverHighlight className="z-0 rounded-lg border border-ghost/[0.10] bg-ghost/[0.06]" />
          {elements.map((node) => (
            <FileTreeNode key={node.id} node={node} />
          ))}
        </div>
      </div>
    </FileTreeContext.Provider>
  );
}

export default FileTree;
