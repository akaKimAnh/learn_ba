import { Fragment } from "react";

export function MarkdownLine({ value }: { value: string }) {
  return (
    <>
      {value
        .split(/(\*\*[^*]+\*\*)/)
        .map((part, index) =>
          part.startsWith("**") ? (
            <strong key={index}>{part.slice(2, -2)}</strong>
          ) : part.startsWith("`") ? (
            <code key={index}>{part.slice(1, -1)}</code>
          ) : (
            <Fragment key={index}>{part}</Fragment>
          ),
        )}
    </>
  );
}
export function List({
  values,
  ordered = false,
}: {
  values: string[];
  ordered?: boolean;
}) {
  const Element = ordered ? "ol" : "ul";
  return (
    <Element>
      {values.map((item) => (
        <li key={item}>
          <MarkdownLine value={item} />
        </li>
      ))}
    </Element>
  );
}
