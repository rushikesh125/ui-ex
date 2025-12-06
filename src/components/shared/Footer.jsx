export default function Footer() {
  const links = {
    Product: ["Features", "Pricing", "Security", "Roadmap"],
    Company: ["About", "Blog", "Careers", "Press"],
    Resources: ["Docs", "Help", "Community", "API"],
  };

  return (
    <footer className="border-t border-slate-100 bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-4 h-4 bg-blue-500 rounded-full" />
            <span className="font-bold text-lg">FlowSpace</span>
          </div>
          <p className="text-sm text-slate-500 max-w-xs">
            The calm workspace for modern teams.
          </p>
        </div>

        {Object.entries(links).map(([category, items]) => (
          <div key={category}>
            <h4 className="font-semibold text-slate-900 mb-3 text-sm">{category}</h4>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-100 text-center text-sm text-slate-500">
        © 2025 FlowSpace. All rights reserved.
      </div>
    </footer>
  );
}
