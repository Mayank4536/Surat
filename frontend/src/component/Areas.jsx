import React from "react";

const Areas = () => {
  // List of Nagpur local areas
  const areas = [
    { name: "Adajan", href: "https://adajan.Aaromittal.in/" },
    { name: "Vesu", href: "https://vesu.Aaromittal.in/" },
    { name: "Piplod", href: "https://piplod.Aaromittal.in/" },
    { name: "Athwa", href: "https://athwa.Aaromittal.in/" },
    { name: "Katargam", href: "https://katargam.Aaromittal.in/" },
    { name: "Amroli", href: "https://varancha.Aaromittal.in/" },
    { name: "Udhna", href: "https://udhna.Aaromittal.in/" },
    { name: "Sachin", href: "https://sachin.Aaromittal.in/" },
    { name: "Dindoli", href: "https://dindoli.Aaromittal.in/" },
    { name: "Limbayat", href: "https://limbayat.Aaromittal.in/" },
    { name: "Bhatar", href: "https://bhatar.Aaromittal.in/" },
    { name: "City Light", href: "https://citylight.Aaromittal.in/" },
    { name: "Nanpura", href: "https://nanpura.Aaromittal.in/" },
    { name: "Sarthana", href: "https://sarthana.Aaromittal.in/" },
    { name: "Kapodra", href: "https://kapodra.Aaromittal.in/" },
    { name: "Punagam", href: "https://punagam.Aaromittal.in/" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-300 mb-6 text-center ">
        Popular Service Areas in Surat
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {areas.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="px-4 py-2  text-white shadow-sm 
                       hover:bg-gray-100 hover:text-black hover:shadow-md
                       transition-all duration-200 ease-in-out
                       border border-gray-100 font-mono
                       text- md:text-base
                       focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            {item.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Areas;
