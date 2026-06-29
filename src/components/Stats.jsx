function Stats() {
  const stats = [
    {
      value: "100%",
      label: "Sistema Web",
    },
    {
      value: "24/7",
      label: "Acesso Online",
    },
    {
      value: "Tempo Real",
      label: "Atualização do Estoque",
    },
    {
      value: "∞",
      label: "Veículos e Bases",
    },
  ];

  return (
    <section className="stats">
      <div className="stats-grid">

        {stats.map((item) => (
          <div className="stat-card" key={item.label}>
            <h2>{item.value}</h2>
            <p>{item.label}</p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Stats;