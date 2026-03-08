import React from 'react';

const TechStack = () => {
  const categories = [
    {
      title: "Infrastructure & Orchestration",
      icon: "🏗",
      items: ["AWS (EC2, Lambda, CloudWatch)", "Kubernetes", "Docker", "Zero-Trust Architecture", "Terraform"]
    },
    {
      title: "Engineering & Logic",
      icon: "⚙️",
      items: ["Node.js", "Python", "Rust", "TypeScript", "PostgreSQL", "Redis", "MongoDB"]
    },
    {
      title: "FinTech & Compliance",
      icon: "💳",
      items: ["Stripe Integration", "PCI-DSS Workflows", "OAuth2 / OpenID", "Encrypted Persistence"]
    },
    {
      title: "Methodology",
      icon: "🛠",
      items: ["Clean Architecture (SOLID)", "TDD", "CI/CD Pipelines", "Query Optimization"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">

      {/* Header */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold font-mono text-glow mb-2">
          // TECHNICAL ARSENAL
        </h2>
        <p className="text-cloud/60">
          A modular stack built for extreme scale.
        </p>
      </div>

      {/* GRID STARTS HERE */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="group p-6 bg-midnight border border-steel/20 rounded-lg hover:border-glow transition-all duration-300"
          >
            {/* ICON WITH HOVER EFFECT */}
            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
              {cat.icon}
            </div>

            <h3 className="font-bold text-lg mb-4 text-cloud">
              {cat.title}
            </h3>

            <ul className="space-y-2">
              {cat.items.map((item, i) => (
                <li
                  key={i}
                  className="text-sm text-cloud/50 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-steel rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

      </div>
      {/* GRID ENDS HERE */}

    </div>
  );
};

export default TechStack;