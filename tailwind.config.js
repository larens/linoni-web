import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // 色彩走 CSS 变量，深色区块（B10/页脚）可以直接在子树里换一套 token
      colors: {
        paper: 'var(--paper)',
        'paper-2': 'var(--paper-2)',
        canvas: 'var(--paper-2)',
        night: 'var(--night)',
        ink: {
          DEFAULT: 'var(--ink)',
          2: 'var(--ink-2)',
          3: 'var(--ink-3)',
          4: 'var(--ink-4)',
        },
        line: {
          DEFAULT: 'var(--line)',
          2: 'var(--line-2)',
        },
        brand: {
          DEFAULT: '#1B61BD',
          dark: '#154C97',
          soft: '#EAF1FB',
        },
        amber: {
          DEFAULT: '#C97B33',
          deep: '#8E5320',
        },
        ok: '#2E7D5B',
        dawn: '#FFD69E',
        noon: '#DCE3E9',
        dusk: '#E9B486',
        nightlight: '#9EB6D6',
      },
      // 八级字阶（规范 3.2）：全站只允许这八个字号，禁止再出现临时 px 值
      fontSize: {
        d1: ['clamp(34px, 4.3vw, 62px)', { lineHeight: '1.16', fontWeight: '500', letterSpacing: '-0.01em' }],
        d2: ['clamp(28px, 2.8vw, 40px)', { lineHeight: '1.3', fontWeight: '500', letterSpacing: '-0.005em' }],
        page: ['clamp(32px, 3.35vw, 48px)', { lineHeight: '1.2', fontWeight: '500', letterSpacing: '-0.01em' }],
        h3: ['clamp(27px, 2.65vw, 38px)', { lineHeight: '1.34', fontWeight: '500', letterSpacing: '-0.005em' }],
        lead: ['20px', { lineHeight: '1.72', fontWeight: '400' }],
        b: ['15.5px', { lineHeight: '1.71', fontWeight: '400' }],
        s: ['14.5px', { lineHeight: '1.58', fontWeight: '400' }],
        tag: ['12.5px', { lineHeight: '1.6', fontWeight: '500', letterSpacing: '0.02em' }],
        xs: ['11.5px', { lineHeight: '1.56', fontWeight: '400', letterSpacing: '0.02em' }],
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Noto Sans CJK SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        serif: [
          '"Noto Serif SC"',
          '"Source Han Serif SC"',
          '"Noto Serif CJK SC"',
          '"Songti SC"',
          'serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        shell: '1180px',
      },
      borderRadius: {
        tag: '8px',
        btn: '14px',
        ui: '16px',
        card: '18px',
        photo: '20px',
      },
      boxShadow: {
        sh1: '0 1px 2px rgba(30,24,14,0.05)',
        sh2: '0 1px 2px rgba(30,24,14,0.05), 0 24px 48px -22px rgba(30,24,14,0.26)',
        sh3: '0 2px 6px rgba(30,24,14,0.06), 0 40px 80px -32px rgba(30,24,14,0.34)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
    },
  },
  plugins: [typography],
};
