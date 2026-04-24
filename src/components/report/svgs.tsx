export const SvgPrev = (props: any) => {
  return (
    <svg
    {...props}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
    >
      <path d="M576-240 336-480l240-240 51 51-189 189 189 189-51 51Z" />
    </svg>
  );
};

export const SvgNext = (props: any) => {
  return (
    <svg
      {...props}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
    >
      <path d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z" />
    </svg>
  );
};
