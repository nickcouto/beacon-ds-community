import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Foundations' } satisfies Meta;
export default meta;

export const Color: StoryObj<typeof meta> = {
  render: () => (
    <main className="beacon-specimen">
      <h1>Color roles</h1>
      <p>Switch the toolbar between light and dark to compare the semantic colors.</p>
      <dl className="beacon-swatches">
        <div><dt>Canvas</dt><dd className="beacon-swatch beacon-swatch-canvas" /></div>
        <div><dt>Surface</dt><dd className="beacon-swatch beacon-swatch-panel" /></div>
        <div><dt>Text</dt><dd className="beacon-swatch beacon-swatch-ink" /></div>
        <div><dt>Primary action</dt><dd className="beacon-swatch beacon-swatch-primary" /></div>
      </dl>
    </main>
  ),
};
