interface TypingIndicatorProps {
  users: string[];
}

const TypingIndicator = ({ users }: TypingIndicatorProps) => {
  if (users.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-200">
      {users.join(', ')} {users.length === 1 ? 'is' : 'are'} typing...
    </div>
  );
};

export default TypingIndicator;
