const TagList = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-1">
    {tags.map((tag) => (
      <li key={tag} className="label-mono rounded-sm bg-raised px-2.5 py-1">
        {tag}
      </li>
    ))}
  </ul>
);

export default TagList;
