export const skills = [
  ["Languages", "C#, JavaScript, TypeScript, HTML5, CSS3"],
  ["Frontend & mobile", "Angular, React, Next.js, React Native, Xamarin"],
  ["Backend", "ASP.NET Core, Node.js, Express.js, REST APIs"],
  ["Databases", "Microsoft SQL Server, MongoDB"],
  ["Tools & deployment", "Git, GitHub, IIS"],
] as const;

export const developmentRoles = [
  {
    employer: "TIVIT",
    role: "Full Stack Developer Trainee",
    dates: "Jun 2023 – Sep 2023",
    highlights: [
      "Developed ASP.NET Core API endpoints for Volumetry, an internal application.",
      "Built frontend components and connected them to the API.",
      "Maintained the SQL Server database and deployed updates through IIS.",
    ],
  },
  {
    employer: "Shift Outsourcing S.A.C.",
    role: "Software Design and Development Trainee",
    dates: "Jul 2022 – Sep 2022",
    highlights: [
      "Worked with UI designers to turn desktop and mobile designs into responsive HTML and CSS landing pages for Conexo.",
      "Added JavaScript validation to the forms.",
    ],
  },
] as const;

export const additionalRoles = [
  ["Kelvion", "Material Handler", "Jun 2026 – Present", "Coordinate inventory, deliveries and shipments in Sperry, Oklahoma."],
  ["ETP Thermal Dynamics", "Warehouse Technician", "Apr 2026 – Jun 2026", "Processed materials and maintained shipping and inventory records."],
  ["FedEx", "Material Handler", "Aug 2025 – Jun 2026", "Scanned, sorted and routed packages in Tulsa."],
  ["Allied Motion", "Assembler", "May 2025 – Feb 2026", "Assembled and tested motor components using technical drawings and measuring tools."],
  ["Oil States", "Assembler", "Jun 2024 – Apr 2025", "Assembled oil and gas products using hand tools, power tools and CNC equipment."],
  ["Gavco Assembly", "Electrical Assembly", "Feb 2024", ""],
  ["Navistar Inc.", "General Assembler", "Oct 2023 – Mar 2024", ""],
] as const;
