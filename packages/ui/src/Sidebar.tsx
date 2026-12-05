export interface NavItem {
  href: string;
  label: string;
  group?: string;
}

export function Sidebar({
  title,
  subtitle,
  items,
  active,
}: {
  title: string;
  subtitle: string;
  items: NavItem[];
  active: string;
}) {
  const groups = items.reduce<Record<string, NavItem[]>>((acc, item) => {
    const group = item.group ?? "Domains";
    acc[group] = acc[group] ?? [];
    acc[group].push(item);
    return acc;
  }, {});

  return (
    <aside className="cos-sidebar">
      <div className="cos-brand">
        <div className="cos-mark">C</div>
        <div>
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
      </div>
      {Object.entries(groups).map(([group, groupItems]) => (
        <div key={group}>
          <div className="cos-nav-label">{group}</div>
          <nav className="cos-nav">
            {groupItems.map((item) => (
              <a key={item.href} href={item.href} className={active === item.href ? "active" : ""}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ))}
    </aside>
  );
}
