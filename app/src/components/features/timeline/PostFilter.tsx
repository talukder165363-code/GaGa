import { Button } from '@/components/ui/button';

interface PostFilterProps {
  selected: 'all' | 'mine' | 'saved';
  onSelect: (value: 'all' | 'mine' | 'saved') => void;
}

const filters: Array<{ value: 'all' | 'mine' | 'saved'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'mine', label: 'Mine' },
  { value: 'saved', label: 'Saved' },
];

const PostFilter = ({ selected, onSelect }: PostFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={selected === filter.value ? 'default' : 'secondary'}
          size="sm"
          onClick={() => onSelect(filter.value)}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
};

export default PostFilter;
