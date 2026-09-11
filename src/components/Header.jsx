export default function Header({ dayType, progress }) {
  const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const greeting = "Good Day!";

  return (
    <header className="header fade-in">
      <div className="header-greeting">{greeting}</div>
      <div className="header-date">{dateStr}</div>
      <div className="header-day-badge">{dayType.toUpperCase()} DAY</div>
    </header>
  );
}
