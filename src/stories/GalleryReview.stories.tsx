import type { Meta, StoryObj } from '@storybook/react-vite';
import { GalleryReview } from '../examples/GalleryReview';

const meta = {
  title: 'Examples/Gallery labels',
  component: GalleryReview,
  render: args => <GalleryReview key={args.initialRole} {...args} />,
} satisfies Meta<typeof GalleryReview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Reviewer: Story = { args: { initialRole: 'reviewer' } };
export const Editor: Story = { args: { initialRole: 'editor' } };
