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
      // 五档字阶：64 / 44 / 34 / 21 / 16，只允许 600 / 500 / 400 三档字重，
      // 28px 以上统一 -0.018em 附近的负字距。tag / xs 只用于胶囊与非正文小标注。
      fontSize: {
        d1: ['clamp(34px, 4.4vw, 64px)', { lineHeight: '1.12', fontWeight: '600', letterSpacing: '-0.022em' }],
        d2: ['clamp(28px, 3vw, 44px)', { lineHeight: '1.18', fontWeight: '600', letterSpacing: '-0.018em' }],
        page: ['clamp(28px, 3vw, 44px)', { lineHeight: '1.18', fontWeight: '600', letterSpacing: '-0.018em' }],
        h3: ['clamp(24px, 2.4vw, 34px)', { lineHeight: '1.29', fontWeight: '600', letterSpacing: '-0.012em' }],
        lead: ['21px', { lineHeight: '1.62', fontWeight: '500' }],
        b: ['16px', { lineHeight: '1.69', fontWeight: '400' }],
        s: ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        tag: ['12.5px', { lineHeight: '1.6', fontWeight: '500', letterSpacing: '0.02em' }],
        xs: ['11.5px', { lineHeight: '1.56', fontWeight: '400', letterSpacing: '0.02em' }],
      },
      // 两套系统字体栈：标题多一档 SF Pro Display，正文不加载任何字体文件
      fontFamily: {
        sans: [
          '-apple-system',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"MiSans"',
          '"Noto Sans SC"',
          'sans-serif',
        ],
        display: [
          '-apple-system',
          '"SF Pro Display"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"MiSans"',
          '"Noto Sans SC"',
          'sans-serif',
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
