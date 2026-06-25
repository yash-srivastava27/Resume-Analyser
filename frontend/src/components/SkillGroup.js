function SkillGroup({ title, icon, items, tone, emptyLabel }) {
  return (
    <div className="skill-group">
      <div className="section-title">
        <span className={`section-icon section-icon-${tone}`}>{icon}</span>
        <h3>{title}</h3>
      </div>

      {items.length ? (
        <div className="chip-list">
          {items.map((item) => (
            <span key={item} className={`chip chip-${tone}`}>
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="empty-copy">{emptyLabel}</p>
      )}
    </div>
  );
}

export default SkillGroup;
