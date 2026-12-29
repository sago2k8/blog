import type { Lang } from '../i18n/ui';

type Text = string | Record<Lang, string>;

export interface UseItem {
  name: string;
  href?: string;
  note?: Text;
}

export interface UseSection {
  title: Record<Lang, string>;
  items: UseItem[];
}

export const text = (t: Text | undefined, lang: Lang) =>
  t === undefined ? '' : typeof t === 'string' ? t : t[lang];

export const usesUpdated = new Date('2026-12-29');

export const uses: UseSection[] = [
  {
    title: { en: 'hardware', es: 'hardware' },
    items: [
      {
        name: 'Minisforum Venus series mini PC',
        note: {
          en: 'AMD Ryzen 9 6900HX, 32 GB RAM, Radeon 680M. Tiny, quiet, and plenty for compiling Zig all day.',
          es: 'AMD Ryzen 9 6900HX, 32 GB de RAM, Radeon 680M. Pequeño, silencioso y de sobra para compilar Zig todo el día.',
        },
      },
      {
        name: '3840×2560 monitor',
        note: {
          en: 'A tall 3:2 panel. More lines of code, fewer splits.',
          es: 'Un panel 3:2 alto. Más líneas de código, menos splits.',
        },
      },
      {
        name: 'Logitech MX Ergo',
        note: { en: 'Trackball. My wrist thanks me.', es: 'Trackball. Mi muñeca lo agradece.' },
      },
      { name: 'Logitech G203', note: { en: 'For when a trackball won’t do.', es: 'Para cuando el trackball no basta.' } },
      {
        name: 'Bose QuietComfort Ultra',
        note: { en: 'Noise cancelling for deep work.', es: 'Cancelación de ruido para concentrarme.' },
      },
    ],
  },
  {
    title: { en: 'desktop', es: 'escritorio' },
    items: [
      {
        name: 'Omarchy',
        href: 'https://omarchy.org',
        note: {
          en: 'Arch Linux + Hyprland, opinionated and keyboard-driven. Tiling windows, no fuss.',
          es: 'Arch Linux + Hyprland, opinado y pensado para el teclado. Ventanas en mosaico, sin complicaciones.',
        },
      },
      { name: 'Kanagawa', note: { en: 'Theme everywhere: desktop, terminal and editor.', es: 'Tema en todas partes: escritorio, terminal y editor.' } },
      { name: 'Superwhisper', href: 'https://superwhisper.com', note: { en: 'Dictation, mostly for talking to agents.', es: 'Dictado, sobre todo para hablar con agentes.' } },
      { name: '1Password', note: { en: 'Passwords, SSH keys and secrets.', es: 'Contraseñas, llaves SSH y secretos.' } },
      { name: 'Obsidian', href: 'https://obsidian.md', note: { en: 'My second brain, in plain Markdown.', es: 'Mi segundo cerebro, en Markdown plano.' } },
    ],
  },
  {
    title: { en: 'terminal & editor', es: 'terminal y editor' },
    items: [
      { name: 'Ghostty', href: 'https://ghostty.org', note: { en: 'Terminal, with CaskaydiaMono Nerd Font.', es: 'Terminal, con CaskaydiaMono Nerd Font.' } },
      { name: 'tmux', note: { en: 'Prefix on Ctrl-Space, vi copy mode.', es: 'Prefijo en Ctrl-Space, modo copia de vi.' } },
      { name: 'Neovim + LazyVim', href: 'https://www.lazyvim.org', note: { en: 'My editor for everything.', es: 'Mi editor para todo.' } },
      { name: 'Starship', href: 'https://starship.rs', note: { en: 'A minimal prompt: directory and git status.', es: 'Prompt minimalista: directorio y estado de git.' } },
      {
        name: 'lazygit, lazydocker, k9s, btop',
        note: { en: 'TUIs for git, containers, Kubernetes and the machine itself.', es: 'TUIs para git, contenedores, Kubernetes y la propia máquina.' },
      },
    ],
  },
  {
    title: { en: 'languages & toolchains', es: 'lenguajes y toolchains' },
    items: [
      { name: 'Zig', href: 'https://ziglang.org', note: { en: 'Where most of my side projects live.', es: 'Donde vive la mayoría de mis proyectos personales.' } },
      { name: 'Go', href: 'https://go.dev' },
      { name: 'Rust', href: 'https://www.rust-lang.org' },
      { name: 'TypeScript + Bun', href: 'https://bun.sh', note: { en: 'This blog included.', es: 'Este blog incluido.' } },
      {
        name: 'Nix + home-manager',
        href: 'https://nix-community.github.io/home-manager/',
        note: { en: 'Reproducible dotfiles and dev environments.', es: 'Dotfiles y entornos de desarrollo reproducibles.' },
      },
      { name: 'mise', href: 'https://mise.jdx.dev', note: { en: 'Per-project tool versions.', es: 'Versiones de herramientas por proyecto.' } },
      {
        name: 'CBMC, TLA+, Lean',
        note: { en: 'For when tests aren’t enough.', es: 'Para cuando los tests no bastan.' },
      },
    ],
  },
  {
    title: { en: 'AI tooling', es: 'herramientas de IA' },
    items: [
      { name: 'Claude Code', href: 'https://claude.com/claude-code' },
      { name: 'OpenCode', href: 'https://opencode.ai' },
      { name: 'Codex', href: 'https://openai.com/codex/' },
      {
        name: 'Cursor',
        href: 'https://cursor.com',
        note: {
          en: 'I switch between agent harnesses a lot. Comparing them is half the fun.',
          es: 'Cambio mucho entre harnesses de agentes. Compararlos es la mitad de la diversión.',
        },
      },
    ],
  },
  {
    title: { en: 'infra', es: 'infra' },
    items: [
      { name: 'Docker + Kubernetes', note: { en: 'Local clusters for sandboxes and experiments.', es: 'Clusters locales para sandboxes y experimentos.' } },
      { name: 'Flux', href: 'https://fluxcd.io', note: { en: 'GitOps.', es: 'GitOps.' } },
      { name: 'sops + age, cosign', note: { en: 'Secrets in git, signed artifacts.', es: 'Secretos en git, artefactos firmados.' } },
    ],
  },
];
