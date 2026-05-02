import plugin from 'tailwindcss/plugin';

const tailmaterPlugin = plugin(
  function ({ addBase, theme }) {
    // Optional: add base styles or CSS variables here
  },
  {
    theme: {
      extend: {}
    }
  }
);

export default tailmaterPlugin;
