export function MenuTab({ url, name, alt }) {
  return (
    <div className="menu-tab">
      <img className="tab-image" src={url} alt={alt} />
      <h3>{name}</h3>
    </div>
  );
}
