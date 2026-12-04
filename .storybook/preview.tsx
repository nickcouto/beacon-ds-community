import type { Preview } from '@storybook/react-vite';
import { BeaconSurface, type BeaconMode } from '../src';
import '../src/beacon.css';

export default {
  decorators: [
    (Story, { globals }) => (
      <BeaconSurface mode={globals.mode as BeaconMode}>
        <Story />
      </BeaconSurface>
    ),
  ],
  globalTypes: {
    mode: {
      description: 'Surface color scheme',
      toolbar: { title: 'Mode', icon: 'mirror', items: ['light', 'dark'] },
    },
  },
  initialGlobals: { mode: 'light' },
  parameters: { layout: 'fullscreen' },
} satisfies Preview;
