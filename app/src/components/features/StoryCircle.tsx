interface StoryCircleProps {
  title: string;
  image: string;
  active?: boolean;
}

const StoryCircle = ({ title, image, active }: StoryCircleProps) => {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className={`h-20 w-20 overflow-hidden rounded-full ${active ? 'ring-2 ring-primary' : 'ring-1 ring-slate-200 dark:ring-slate-700'}`}>
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <span className="text-xs text-muted-foreground">{title}</span>
    </div>
  );
};

export default StoryCircle;
