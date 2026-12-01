import { Spinner } from '@/lib/components/ui/spinner';

export default function Loader() {
  return (
    <div className="flex h-32 w-full items-center justify-center">
      <Spinner />
    </div>
  );
}
