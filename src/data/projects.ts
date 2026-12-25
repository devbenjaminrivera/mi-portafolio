export const PROJECTS = [
  {
    title: "Copa Cevi",
    description:
      "Plataforma integral para la gestión de torneos de fútbol para la residencia de varones de la UnACh. Permite administrar brackets, equipos y resultados de forma dinámica.",
    tech: ["Next.js 14", "Supabase (PostgreSQL + Auth + Realtime)", "Tailwind CSS", "TypeScript", "Vercel"],
    highlights: ["Gestión de torneos", "Tiempo real (Realtime)", "Multi-usuario con roles"],
    kpi: "500+ usuarios/mes · 0 downtime 2 años",
    statusType: "active" as const,
    githubUrl: "",
    liveUrl: "",
    imageUrl: "/images/copacevi.png",
    imageStyle: "logo" as const,
  },
  {
    title: "Calculadora de Promedios",
    description:
      "App web para estudiantes universitarios que automatiza el cálculo de promedios ponderados. Permite ingresar notas y su porcentaje correspondiente para obtener el promedio final de forma rápida y precisa.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    highlights: ["Cálculo ponderado automático", "Historial de notas", "Exportar PDF"],
    kpi: "100% client-side · < 100ms respuesta",
    statusType: "complete" as const,
    liveUrl: "",
    imageUrl: "/images/calc.png",
    imageStyle: "logo" as const,
  },
  {
    title: "S.A.M. (Sistema Autónomo Móvil)",
    description:
      "Sistema Autónomo Móvil — automatiza interacciones con aplicaciones móviles y controla funciones del dispositivo de manera autónoma mediante lógica de IA.",
    tech: ["Automatización", "Lógica de IA", "Control Móvil"],
    highlights: ["Automatización con IA", "Control de dispositivo", "En desarrollo activo"],
    kpi: "En desarrollo",
    statusType: "wip" as const,
    imageUrl: "/images/int.png",
    imageStyle: "logo" as const
  },
];
