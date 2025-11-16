import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect('/fa');
  return null;
}