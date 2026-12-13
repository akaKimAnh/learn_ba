import "./rabbit.css";

export function RabbitMascot({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={className ? "rabbit-mascot " + className : "rabbit-mascot"}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="rabbit-head">
        <i className="rabbit-ear" />
        <i className="rabbit-ear rabbit-ear-right" />
        <span className="rabbit-face">
          <b />
          <b />
          <em />
        </span>
        <span className="rabbit-book" />
      </span>
    </span>
  );
}
