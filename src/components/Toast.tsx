import { useNavigation } from '../context/NavigationContext';

export function Toast() {
  const { toastMessage } = useNavigation();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 sm:bottom-6 right-5 z-[60] bg-primary text-on-primary px-4 py-3 rounded-lg shadow-xl font-label-md text-label-md flex items-center gap-2 border border-primary-container animate-fade-in"
    >
      <span className="material-symbols-outlined text-secondary-container text-[18px]">check_circle</span>
      <span>{toastMessage}</span>
    </div>
  );
}
