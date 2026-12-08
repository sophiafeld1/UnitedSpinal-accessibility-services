import Container from "./Container";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  compact?: boolean;
  subtitleClassName?: string;
  titleClassName?: string;
  className?: string;
}

export default function PageHeader({
  title,
  subtitle,
  compact,
  subtitleClassName = "max-w-3xl",
  titleClassName = "text-3xl md:text-4xl",
  className,
}: PageHeaderProps) {
  return (
    <section className={`bg-accent-light ${className ?? (compact ? "py-5" : "py-12")}`}>
      <Container>
        <h1 className={`${titleClassName} font-bold text-center ${compact ? "mb-2" : "mb-3"}`}>
          {title}
        </h1>
        <div
          className={`h-1 w-14 bg-accent rounded-full mx-auto ${compact ? "mb-0" : "mb-4"}`}
          aria-hidden="true"
        />
        {subtitle && (
          <p className={`text-gray-600 text-center mx-auto text-lg ${subtitleClassName}`}>
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
