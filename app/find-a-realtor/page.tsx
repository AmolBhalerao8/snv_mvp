import type { Metadata } from 'next';
import { FindARealtorClient } from './FindARealtorClient';

export const metadata: Metadata = {
  title: 'Find a REALTOR®'
};

export default function FindARealtorPage() {
  return <FindARealtorClient />;
}
