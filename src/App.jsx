import { useState, useEffect } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import TaskItem from "./components/TaskItem.jsx";
import TechBackground from "./components/TechBackground.jsx";
import {
  BrandMarkIcon,
  CheckCircleIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  GlobeIcon,
  LayersIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  SparklesIcon,
  TrophyIcon
} from "./components/Icons.jsx";

const MONO_FONT = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

const GLASS_SURFACE = {
  backgroundColor: "rgba(11, 16, 33, 0.62)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(168, 85, 247, 0.24)",
  boxShadow:
    "0 22px 54px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
};

const TAREAS_INICIALES = [
  { id: 1, nombre: "Aprender componentes", completada: false },
  { id: 2, nombre: "Practicar props", completada: true },
  { id: 3, nombre: "Estudiar useState", completada: false }
];

const TITULOS_API = [
  "Aprendiendo React",
  "Practicando componentes",
  "Conociendo las APIs"
];

const DESCRIPCIONES_API = [
  "Estoy aprendiendo a crear aplicaciones modernas utilizando React.",
  "Los componentes permiten organizar, escalar y reutilizar nuestro código.",
  "Las APIs nos permiten conectar la interfaz con servicios externos."
];

function ProgressRing({ value }) {
  const size = 118;
  const strokeWidth = 8.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <Box
      sx={{
        position: "relative",
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }}
    >
      <svg
        width={size}
        height={size}
        style={{
          transform: "rotate(-90deg)",
          filter: "drop-shadow(0 0 10px rgba(34, 211, 238, 0.35))"
        }}
      >
        <defs>
          <linearGradient id="progressRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="42%" stopColor="#a855f7" />
            <stop offset="76%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(168, 85, 247, 0.18)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressRingGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 0.65s cubic-bezier(0.22, 1, 0.36, 1)"
          }}
        />
      </svg>

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Typography
          sx={{
            fontFamily: MONO_FONT,
            fontSize: "1.5rem",
            fontWeight: 700,
            lineHeight: 1,
            background: "linear-gradient(120deg, #ffffff 10%, #67e8f9 95%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            fontVariantNumeric: "tabular-nums"
          }}
        >
          {value}%
        </Typography>
        <Typography
          sx={{
            fontSize: "0.68rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#c084fc",
            mt: 0.5
          }}
        >
          Avance
        </Typography>
      </Box>
    </Box>
  );
}

function App() {
  const [tareas, setTareas] = useState(() => {
    try {
      const tareasGuardadas = localStorage.getItem("misTareas");
      return tareasGuardadas ? JSON.parse(tareasGuardadas) : TAREAS_INICIALES;
    } catch {
      return TAREAS_INICIALES;
    }
  });

  const [nuevaTarea, setNuevaTarea] = useState("");
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    localStorage.setItem("misTareas", JSON.stringify(tareas));
  }, [tareas]);

  // Estadísticas
  const totalTareas = tareas.length;
  const completadas = tareas.filter((tarea) => tarea.completada).length;
  const pendientes = totalTareas - completadas;
  const progreso =
    totalTareas === 0 ? 0 : Math.round((completadas / totalTareas) * 100);

  // Filtrar y buscar tareas
  const tareasFiltradas = tareas.filter((tarea) => {
    const coincideBusqueda = tarea.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideFiltro =
      filtro === "todas" ||
      (filtro === "pendientes" && !tarea.completada) ||
      (filtro === "completadas" && tarea.completada);

    return coincideBusqueda && coincideFiltro;
  });

  // Sistema de logros
  const mensajeLogro =
    totalTareas === 0
      ? "Agrega tu primera tarea y comienza tu ruta de aprendizaje."
      : progreso === 100
      ? "¡Increíble! Has completado todas tus tareas actuales."
      : completadas >= 5
      ? "¡Excelente constancia! Ya superaste las 5 tareas completadas."
      : completadas >= 1
      ? "¡Muy bien! Conseguiste tu primer logro. Sigue avanzando."
      : "Cada pequeño paso cuenta. Tu primer logro está a un clic.";

  const hitos = [
    {
      titulo: "Primer paso",
      detalle: "Completa al menos 1 tarea",
      alcanzado: completadas >= 1
    },
    {
      titulo: "Ritmo constante",
      detalle: "Completa 5 tareas o más",
      alcanzado: completadas >= 5
    },
    {
      titulo: "Objetivo al 100%",
      detalle: "Todas las tareas completadas",
      alcanzado: totalTareas > 0 && progreso === 100
    }
  ];

  // Acciones de tareas
  function agregarTarea() {
    if (nuevaTarea.trim() === "") return;

    const tarea = {
      id: Date.now(),
      nombre: nuevaTarea.trim(),
      completada: false
    };

    setTareas((anteriores) => [tarea, ...anteriores]);
    setNuevaTarea("");
  }

  function completarTarea(id) {
    setTareas((anteriores) =>
      anteriores.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  }

  function eliminarTarea(id) {
    setTareas((anteriores) => anteriores.filter((tarea) => tarea.id !== id));
  }

  function editarTarea(id, nuevoTexto) {
    setTareas((anteriores) =>
      anteriores.map((tarea) =>
        tarea.id === id ? { ...tarea, nombre: nuevoTexto } : tarea
      )
    );
  }

  function limpiarCompletadas() {
    setTareas((anteriores) => anteriores.filter((tarea) => !tarea.completada));
  }

  // Consultar API
  async function cargarPublicaciones() {
    setCargando(true);
    setError("");

    try {
      const respuesta = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=3"
      );

      if (!respuesta.ok) {
        throw new Error("Error al obtener los datos");
      }

      const datos = await respuesta.json();
      setPublicaciones(datos);
    } catch {
      setError("No se pudieron cargar las publicaciones. Inténtalo nuevamente.");
    } finally {
      setCargando(false);
    }
  }

  const metricas = [
    {
      titulo: "Total de tareas",
      subtitulo: "Registradas en tu espacio",
      valor: totalTareas,
      color: "#22d3ee",
      gradienteValor: "linear-gradient(120deg, #ffffff 10%, #22d3ee 100%)",
      bgIcono: "rgba(34, 211, 238, 0.16)",
      borde: "rgba(34, 211, 238, 0.3)",
      bordeHover: "rgba(34, 211, 238, 0.72)",
      sombraHover: "0 20px 44px rgba(34, 211, 238, 0.2)",
      Icono: LayersIcon
    },
    {
      titulo: "Pendientes",
      subtitulo: "Listas para practicar",
      valor: pendientes,
      color: "#fb923c",
      gradienteValor: "linear-gradient(120deg, #ffffff 10%, #fb923c 100%)",
      bgIcono: "rgba(251, 146, 60, 0.16)",
      borde: "rgba(251, 146, 60, 0.3)",
      bordeHover: "rgba(251, 146, 60, 0.72)",
      sombraHover: "0 20px 44px rgba(251, 146, 60, 0.2)",
      Icono: ClockIcon
    },
    {
      titulo: "Completadas",
      subtitulo: "Objetivos alcanzados",
      valor: completadas,
      color: "#2dd4bf",
      gradienteValor: "linear-gradient(120deg, #ffffff 10%, #34d399 100%)",
      bgIcono: "rgba(45, 212, 191, 0.16)",
      borde: "rgba(45, 212, 191, 0.3)",
      bordeHover: "rgba(45, 212, 191, 0.72)",
      sombraHover: "0 20px 44px rgba(45, 212, 191, 0.2)",
      Icono: CheckCircleIcon
    }
  ];

  const opcionesFiltro = [
    { valor: "todas", texto: "Todas", cuenta: totalTareas },
    { valor: "pendientes", texto: "Pendientes", cuenta: pendientes },
    { valor: "completadas", texto: "Completadas", cuenta: completadas }
  ];

  const etiquetasTech = [
    { texto: "React 19", color: "#22d3ee", bg: "rgba(34, 211, 238, 0.14)", borde: "rgba(34, 211, 238, 0.35)" },
    { texto: "Material UI", color: "#c084fc", bg: "rgba(168, 85, 247, 0.16)", borde: "rgba(192, 132, 252, 0.38)" },
    { texto: "Vite", color: "#f472b6", bg: "rgba(236, 72, 153, 0.15)", borde: "rgba(244, 114, 182, 0.38)" },
    { texto: "REST API", color: "#34d399", bg: "rgba(52, 211, 153, 0.14)", borde: "rgba(52, 211, 153, 0.35)" }
  ];

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        bgcolor: "#060814",
        color: "text.primary",
        overflow: "hidden"
      }}
    >
      {/* Fondo tecnológico animado de pantalla completa */}
      <TechBackground />

      {/* Barra superior glassmorphism luminosa */}
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          borderBottom: "1px solid rgba(168, 85, 247, 0.22)",
          backgroundColor: "rgba(6, 8, 20, 0.72)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.35)"
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ py: 1.75 }}
            spacing={2}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  borderRadius: 2.75,
                  background: "linear-gradient(135deg, #a855f7 0%, #ec4899 52%, #06b6d4 100%)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 24px rgba(168, 85, 247, 0.5)"
                }}
              >
                <BrandMarkIcon size={21} />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.15,
                    background: "linear-gradient(90deg, #ffffff 0%, #e9d5ff 60%, #67e8f9 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent"
                  }}
                >
                  React Learning App
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#22d3ee"
                  }}
                >
                  My Learning Space
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box
                sx={{
                  display: { xs: "none", sm: "inline-flex" },
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1.25,
                  px: 1.65,
                  py: 0.7,
                  lineHeight: 1.1,
                  borderRadius: 99,
                  backgroundColor: "rgba(45, 212, 191, 0.12)",
                  border: "1px solid rgba(45, 212, 191, 0.35)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#5eead4"
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    flexShrink: 0,
                    bgcolor: "#2dd4bf",
                    boxShadow: "0 0 10px #2dd4bf"
                  }}
                />
                Guardado local activo
              </Box>

              <Box
                sx={{
                  px: 1.5,
                  py: 0.65,
                  borderRadius: 99,
                  backgroundColor: "rgba(168, 85, 247, 0.14)",
                  border: "1px solid rgba(192, 132, 252, 0.34)",
                  fontFamily: MONO_FONT,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#d8b4fe",
                  fontVariantNumeric: "tabular-nums"
                }}
              >
                <Box component="span" sx={{ color: "#ffffff" }}>
                  {completadas}
                </Box>
                /{totalTareas} listas
              </Box>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Contenido principal */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 3.5, md: 5 }
        }}
      >
        {/* HERO BENTO VIBRANTE */}
        <Box
          sx={{
            ...GLASS_SURFACE,
            position: "relative",
            borderRadius: 4,
            p: { xs: 3, md: 4.5 },
            mb: 3.5,
            overflow: "hidden",
            backgroundImage:
              "linear-gradient(125deg, rgba(168, 85, 247, 0.24) 0%, rgba(14, 19, 39, 0.84) 44%, rgba(236, 72, 153, 0.18) 76%, rgba(6, 182, 212, 0.24) 100%)",
            borderColor: "rgba(192, 132, 252, 0.35)",
            boxShadow:
              "0 24px 60px rgba(88, 28, 135, 0.26), 0 0 0 1px rgba(34, 211, 238, 0.14) inset"
          }}
        >
          {/* Línea luminosa superior */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background:
                "linear-gradient(90deg, #a855f7 0%, #ec4899 45%, #22d3ee 80%, #34d399 100%)"
            }}
          />

          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            justifyContent="space-between"
            spacing={3.5}
          >
            <Box sx={{ maxWidth: 660 }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1.25,
                  px: 1.75,
                  py: 0.65,
                  mb: 2,
                  lineHeight: 1.15,
                  borderRadius: 99,
                  background:
                    "linear-gradient(135deg, rgba(168, 85, 247, 0.24), rgba(34, 211, 238, 0.2))",
                  border: "1px solid rgba(232, 121, 249, 0.42)",
                  color: "#f5d0fe",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  boxShadow: "0 0 18px rgba(168, 85, 247, 0.25)"
                }}
              >
                <SparklesIcon size={15} />
                Espacio de desarrollo web interactivo
              </Box>

              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: "1.88rem", sm: "2.4rem", md: "2.75rem" },
                  lineHeight: 1.1,
                  mb: 1.5,
                  background:
                    "linear-gradient(95deg, #ffffff 8%, #f0abfc 48%, #38bdf8 88%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent"
                }}
              >
                Bienvenido a tu espacio de aprendizaje
              </Typography>

              <Typography
                sx={{
                  color: "#cbd5e1",
                  fontSize: { xs: "0.95rem", md: "1.03rem" },
                  lineHeight: 1.65,
                  maxWidth: 590
                }}
              >
                Organiza tus objetivos técnicos, mide tu avance en tiempo real y
                practica consumo de APIs con una interfaz diseñada para
                mantenerte enfocado e inspirado.
              </Typography>

              <Stack
                direction="row"
                flexWrap="wrap"
                sx={{ mt: 2.75, gap: 1 }}
              >
                {etiquetasTech.map((tag) => (
                  <Box
                    key={tag.texto}
                    sx={{
                      px: 1.4,
                      py: 0.48,
                      borderRadius: 2,
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      fontFamily: MONO_FONT,
                      color: tag.color,
                      backgroundColor: tag.bg,
                      border: `1px solid ${tag.borde}`
                    }}
                  >
                    {tag.texto}
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Anillo de progreso en vivo */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2.5,
                px: 2.75,
                py: 2.25,
                borderRadius: 3.5,
                background:
                  "linear-gradient(145deg, rgba(6, 9, 22, 0.78), rgba(18, 22, 46, 0.78))",
                border: "1px solid rgba(34, 211, 238, 0.28)",
                boxShadow: "0 12px 32px rgba(6, 182, 212, 0.14)",
                alignSelf: { xs: "stretch", md: "center" },
                justifyContent: { xs: "space-between", md: "center" }
              }}
            >
              <ProgressRing value={progreso} />
              <Box sx={{ display: { xs: "block", md: "none", lg: "block" } }}>
                <Typography
                  sx={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                    color: "#22d3ee",
                    mb: 0.5
                  }}
                >
                  Resumen actual
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1.02rem",
                    fontWeight: 700,
                    color: "#ffffff",
                    mb: 0.35
                  }}
                >
                  {completadas} de {totalTareas} tareas
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#cbd5e1" }}>
                  {pendientes === 0 && totalTareas > 0
                    ? "¡Todo completado!"
                    : `${pendientes} por completar`}
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* TARJETAS KPI VIBRANTES */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
            gap: 2.25,
            mb: 3.5
          }}
        >
          {metricas.map(
            ({
              titulo,
              subtitulo,
              valor,
              color,
              gradienteValor,
              bgIcono,
              borde,
              bordeHover,
              sombraHover,
              Icono
            }) => (
              <Box
                key={titulo}
                sx={{
                  ...GLASS_SURFACE,
                  borderRadius: 3.5,
                  p: 2.75,
                  borderColor: borde,
                  transition:
                    "transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    borderColor: bordeHover,
                    boxShadow: sombraHover
                  }
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={2.5}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        color: "#cbd5e1",
                        mb: 1
                      }}
                    >
                      {titulo}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: MONO_FONT,
                        fontSize: "2.35rem",
                        fontWeight: 800,
                        lineHeight: 1.05,
                        background: gradienteValor,
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                        fontVariantNumeric: "tabular-nums"
                      }}
                    >
                      {valor}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      flexShrink: 0,
                      borderRadius: 3,
                      backgroundColor: bgIcono,
                      color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1px solid ${borde}`,
                      boxShadow: `0 0 18px ${bgIcono}`
                    }}
                  >
                    <Icono size={22} />
                  </Box>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={1.25} sx={{ mt: 2 }}>
                  <Box
                    sx={{
                      width: 28,
                      height: 3.5,
                      borderRadius: 99,
                      backgroundColor: color,
                      boxShadow: `0 0 10px ${color}`
                    }}
                  />
                  <Typography sx={{ fontSize: "0.79rem", color: "#94a3b8" }}>
                    {subtitulo}
                  </Typography>
                </Stack>
              </Box>
            )
          )}
        </Box>

        {/* WORKSPACE PRINCIPAL EN 2 COLUMNAS */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.55fr 1fr" },
            gap: 3,
            alignItems: "start"
          }}
        >
          {/* COLUMNA IZQUIERDA: GESTIÓN DE TAREAS */}
          <Box
            sx={{
              ...GLASS_SURFACE,
              borderRadius: 4,
              p: { xs: 2.5, sm: 3.5 },
              borderColor: "rgba(168, 85, 247, 0.28)"
            }}
          >
            {/* Header de sección */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1.5}
              sx={{ mb: 3 }}
            >
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: "1.4rem",
                    mb: 0.4,
                    background: "linear-gradient(90deg, #ffffff 0%, #c084fc 85%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent"
                  }}
                >
                  Mis tareas
                </Typography>
                <Typography sx={{ color: "#a5b4cf", fontSize: "0.88rem" }}>
                  Administra tus actividades de aprendizaje. Doble clic para editar rápido.
                </Typography>
              </Box>

              {completadas > 0 && (
                <Button
                  size="small"
                  onClick={limpiarCompletadas}
                  sx={{
                    color: "#fda4af",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    px: 1.5,
                    py: 0.65,
                    borderRadius: 2.25,
                    border: "1px solid rgba(251, 113, 133, 0.32)",
                    backgroundColor: "rgba(244, 63, 94, 0.1)",
                    "&:hover": {
                      color: "#ffffff",
                      borderColor: "rgba(251, 113, 133, 0.65)",
                      backgroundColor: "rgba(244, 63, 94, 0.22)"
                    }
                  }}
                >
                  Limpiar completadas ({completadas})
                </Button>
              )}
            </Stack>

            {/* Barra para agregar tarea */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ mb: 2.75 }}
            >
              <TextField
                fullWidth
                placeholder="¿Qué deseas aprender hoy?"
                value={nuevaTarea}
                onChange={(e) => setNuevaTarea(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") agregarTarea();
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: "#22d3ee" }}>
                        <PlusIcon size={18} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment
                        position="end"
                        sx={{ display: { xs: "none", sm: "flex" } }}
                      >
                        <Box
                          component="kbd"
                          sx={{
                            px: 0.9,
                            py: 0.3,
                            borderRadius: 1.25,
                            fontSize: "0.68rem",
                            fontFamily: MONO_FONT,
                            color: "#c084fc",
                            backgroundColor: "rgba(168, 85, 247, 0.14)",
                            border: "1px solid rgba(192, 132, 252, 0.3)"
                          }}
                        >
                          Enter ↵
                        </Box>
                      </InputAdornment>
                    )
                  }
                }}
                sx={{
                  "& .MuiOutlinedInput-input": {
                    py: 1.4,
                    fontSize: "0.95rem"
                  }
                }}
              />

              <Button
                className="vibrant-gradient-btn"
                variant="contained"
                onClick={agregarTarea}
                disabled={nuevaTarea.trim() === ""}
                startIcon={<PlusIcon size={17} />}
                sx={{
                  minWidth: { sm: 142 },
                  px: 2.5,
                  py: 1.35,
                  borderRadius: 3,
                  color: "#ffffff",
                  fontWeight: 700,
                  boxShadow: "0 10px 28px rgba(236, 72, 153, 0.35)",
                  transition: "transform 0.22s ease, box-shadow 0.22s ease, opacity 0.22s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 14px 34px rgba(34, 211, 238, 0.42)"
                  },
                  "&.Mui-disabled": {
                    background: "rgba(168, 85, 247, 0.16)",
                    color: "rgba(248, 250, 252, 0.36)",
                    boxShadow: "none"
                  }
                }}
              >
                Agregar
              </Button>
            </Stack>

            {/* Barra de búsqueda y filtros segmentados */}
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={1.5}
              alignItems={{ xs: "stretch", md: "center" }}
              sx={{ mb: 3 }}
            >
              <TextField
                fullWidth
                size="small"
                placeholder="Buscar una tarea..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: "#c084fc" }}>
                        <SearchIcon size={16} />
                      </InputAdornment>
                    ),
                    endAdornment: busqueda ? (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setBusqueda("")}
                          aria-label="Limpiar búsqueda"
                          sx={{ color: "#c084fc", p: 0.4 }}
                        >
                          <CloseIcon size={14} />
                        </IconButton>
                      </InputAdornment>
                    ) : null
                  }
                }}
                sx={{
                  flex: 1,
                  "& .MuiOutlinedInput-input": {
                    py: 1,
                    fontSize: "0.88rem"
                  }
                }}
              />

              {/* Filtros segmentados */}
              <Stack
                direction="row"
                spacing={0.5}
                sx={{
                  p: 0.5,
                  borderRadius: 3,
                  backgroundColor: "rgba(6, 9, 22, 0.72)",
                  border: "1px solid rgba(168, 85, 247, 0.24)",
                  flexShrink: 0
                }}
              >
                {opcionesFiltro.map((opcion) => {
                  const activo = filtro === opcion.valor;
                  return (
                    <Button
                      key={opcion.valor}
                      size="small"
                      onClick={() => setFiltro(opcion.valor)}
                      sx={{
                        flex: { xs: 1, md: "initial" },
                        px: 1.5,
                        py: 0.7,
                        gap: 1,
                        borderRadius: 2.25,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        color: activo ? "#ffffff" : "#a5b4cf",
                        background: activo
                          ? "linear-gradient(135deg, rgba(168, 85, 247, 0.78) 0%, rgba(236, 72, 153, 0.72) 100%)"
                          : "transparent",
                        border: "1px solid",
                        borderColor: activo
                          ? "rgba(244, 114, 182, 0.55)"
                          : "transparent",
                        boxShadow: activo
                          ? "0 6px 18px rgba(236, 72, 153, 0.28)"
                          : "none",
                        "&:hover": {
                          background: activo
                            ? "linear-gradient(135deg, rgba(168, 85, 247, 0.9) 0%, rgba(236, 72, 153, 0.85) 100%)"
                            : "rgba(168, 85, 247, 0.14)",
                          color: "#ffffff"
                        }
                      }}
                    >
                      <span>{opcion.texto}</span>
                      <Box
                        component="span"
                        sx={{
                          px: 0.75,
                          py: 0.15,
                          borderRadius: 99,
                          fontFamily: MONO_FONT,
                          fontSize: "0.7rem",
                          lineHeight: 1.2,
                          backgroundColor: activo
                            ? "rgba(255, 255, 255, 0.22)"
                            : "rgba(168, 85, 247, 0.14)",
                          color: activo ? "#ffffff" : "#c084fc"
                        }}
                      >
                        {opcion.cuenta}
                      </Box>
                    </Button>
                  );
                })}
              </Stack>
            </Stack>

            {/* Lista de tareas */}
            {tareasFiltradas.length === 0 ? (
              <Box
                sx={{
                  textAlign: "center",
                  py: 6,
                  px: 3,
                  borderRadius: 3.5,
                  border: "1px dashed rgba(192, 132, 252, 0.3)",
                  backgroundColor: "rgba(6, 9, 22, 0.45)"
                }}
              >
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    mx: "auto",
                    mb: 1.75,
                    borderRadius: 3,
                    background:
                      "linear-gradient(135deg, rgba(168, 85, 247, 0.22), rgba(34, 211, 238, 0.2))",
                    border: "1px solid rgba(192, 132, 252, 0.38)",
                    color: "#22d3ee",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  {tareas.length === 0 ? <LayersIcon size={22} /> : <SearchIcon size={22} />}
                </Box>
                <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
                  {tareas.length === 0 ? "Tu lista está vacía" : "Sin coincidencias"}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "0.86rem" }}>
                  {tareas.length === 0
                    ? "Agrega tu primera actividad arriba para comenzar a medir tu progreso."
                    : "No encontramos tareas con esos criterios de búsqueda o filtro."}
                </Typography>
              </Box>
            ) : (
              <Stack spacing={1.3}>
                {tareasFiltradas.map((tarea) => (
                  <TaskItem
                    key={tarea.id}
                    tarea={tarea}
                    completar={completarTarea}
                    eliminar={eliminarTarea}
                    editar={editarTarea}
                  />
                ))}
              </Stack>
            )}
          </Box>

          {/* COLUMNA DERECHA: PROGRESO, LOGROS Y API */}
          <Stack spacing={3}>
            {/* PANEL DE PROGRESO Y LOGROS */}
            <Box
              sx={{
                ...GLASS_SURFACE,
                borderRadius: 4,
                p: { xs: 2.5, sm: 3 },
                borderColor: "rgba(236, 72, 153, 0.28)"
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 2.25 }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      flexShrink: 0,
                      borderRadius: 2.5,
                      background:
                        "linear-gradient(135deg, rgba(251, 146, 60, 0.24), rgba(236, 72, 153, 0.24))",
                      border: "1px solid rgba(251, 146, 60, 0.45)",
                      color: "#fbbf24",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 18px rgba(251, 146, 60, 0.22)"
                    }}
                  >
                    <TrophyIcon size={20} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontSize: "1.06rem", lineHeight: 1.2 }}>
                      Progreso y logros
                    </Typography>
                    <Typography sx={{ fontSize: "0.78rem", color: "#f9a8d4" }}>
                      Metas desbloqueables
                    </Typography>
                  </Box>
                </Stack>

                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontSize: "1rem",
                    fontWeight: 800,
                    background: "linear-gradient(90deg, #f472b6, #22d3ee)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent"
                  }}
                >
                  {progreso}%
                </Typography>
              </Stack>

              {/* Barra lineal neón con brillo animado */}
              <Box
                sx={{
                  height: 10,
                  borderRadius: 99,
                  backgroundColor: "rgba(168, 85, 247, 0.16)",
                  overflow: "hidden",
                  mb: 2.25,
                  border: "1px solid rgba(255, 255, 255, 0.06)"
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: `${progreso}%`,
                    height: "100%",
                    borderRadius: 99,
                    background:
                      "linear-gradient(90deg, #ec4899 0%, #a855f7 38%, #22d3ee 75%, #34d399 100%)",
                    boxShadow: "0 0 18px rgba(34, 211, 238, 0.55)",
                    transition: "width 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                    overflow: "hidden",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      width: "45%",
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
                      animation: "progressSheen 2.8s ease-in-out infinite"
                    }
                  }}
                />
              </Box>

              {/* Mensaje motivacional */}
              <Box
                sx={{
                  p: 2,
                  mb: 2.25,
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.14) 55%, rgba(34, 211, 238, 0.16) 100%)",
                  border: "1px solid rgba(232, 121, 249, 0.34)"
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.91rem",
                    fontWeight: 600,
                    color: "#f8fafc",
                    lineHeight: 1.5
                  }}
                >
                  {mensajeLogro}
                </Typography>
                <Typography
                  sx={{
                    mt: 0.75,
                    fontSize: "0.76rem",
                    fontFamily: MONO_FONT,
                    color: "#67e8f9"
                  }}
                >
                  {completadas} de {totalTareas} tareas completadas
                </Typography>
              </Box>

              {/* Hitos visuales */}
              <Stack spacing={1.1}>
                {hitos.map((hito) => (
                  <Stack
                    key={hito.titulo}
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{
                      px: 1.75,
                      py: 1.25,
                      borderRadius: 2.5,
                      backgroundColor: hito.alcanzado
                        ? "rgba(45, 212, 191, 0.12)"
                        : "rgba(6, 9, 22, 0.52)",
                      border: "1px solid",
                      borderColor: hito.alcanzado
                        ? "rgba(45, 212, 191, 0.42)"
                        : "rgba(168, 85, 247, 0.16)",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <Box
                      sx={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        background: hito.alcanzado
                          ? "linear-gradient(135deg, #22d3ee, #34d399)"
                          : "rgba(168, 85, 247, 0.14)",
                        color: hito.alcanzado ? "#022c22" : "#7e8ba8",
                        boxShadow: hito.alcanzado
                          ? "0 0 12px rgba(45, 212, 191, 0.5)"
                          : "none"
                      }}
                    >
                      <CheckIcon size={13} strokeWidth={2.7} />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: hito.alcanzado ? "#ecfdf5" : "#cbd5e1"
                        }}
                      >
                        {hito.titulo}
                      </Typography>
                      <Typography sx={{ fontSize: "0.74rem", color: "#94a3b8" }}>
                        {hito.detalle}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Box>

            {/* EXPLORADOR DE API */}
            <Box
              sx={{
                ...GLASS_SURFACE,
                borderRadius: 4,
                p: { xs: 2.5, sm: 3 },
                borderColor: "rgba(34, 211, 238, 0.3)"
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={1.5}
                sx={{ mb: 1.5 }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      flexShrink: 0,
                      borderRadius: 2.5,
                      background:
                        "linear-gradient(135deg, rgba(34, 211, 238, 0.24), rgba(59, 130, 246, 0.24))",
                      border: "1px solid rgba(34, 211, 238, 0.45)",
                      color: "#22d3ee",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 18px rgba(34, 211, 238, 0.24)"
                    }}
                  >
                    <GlobeIcon size={20} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontSize: "1.06rem", lineHeight: 1.2 }}>
                      Publicaciones de una API
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: MONO_FONT,
                        fontSize: "0.71rem",
                        fontWeight: 600,
                        color: "#22d3ee"
                      }}
                    >
                      GET /posts?_limit=3
                    </Typography>
                  </Box>
                </Stack>
              </Stack>

              <Typography
                sx={{
                  color: "#a5b4cf",
                  fontSize: "0.86rem",
                  lineHeight: 1.6,
                  mb: 2.25
                }}
              >
                Consulta información externa en vivo mediante una solicitud
                asíncrona con{" "}
                <Box
                  component="code"
                  sx={{
                    px: 0.75,
                    py: 0.15,
                    borderRadius: 1,
                    fontFamily: MONO_FONT,
                    fontSize: "0.78rem",
                    color: "#67e8f9",
                    backgroundColor: "rgba(34, 211, 238, 0.14)",
                    border: "1px solid rgba(34, 211, 238, 0.28)"
                  }}
                >
                  fetch
                </Box>
                .
              </Typography>

              <Button
                fullWidth
                variant="contained"
                onClick={cargarPublicaciones}
                disabled={cargando}
                startIcon={
                  cargando ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <RefreshIcon size={16} />
                  )
                }
                sx={{
                  py: 1.2,
                  borderRadius: 2.75,
                  background: "linear-gradient(135deg, #06b6d4 0%, #6366f1 55%, #ec4899 100%)",
                  color: "#ffffff",
                  fontWeight: 700,
                  boxShadow: "0 10px 28px rgba(6, 182, 212, 0.3)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    background: "linear-gradient(135deg, #22d3ee 0%, #818cf8 55%, #f472b6 100%)",
                    boxShadow: "0 14px 32px rgba(168, 85, 247, 0.38)"
                  }
                }}
              >
                {cargando
                  ? "Consultando API..."
                  : publicaciones.length > 0
                  ? "Actualizar publicaciones"
                  : "Consultar API"}
              </Button>

              {error && (
                <Box
                  sx={{
                    mt: 2,
                    p: 1.5,
                    borderRadius: 2.5,
                    backgroundColor: "rgba(244, 63, 94, 0.14)",
                    border: "1px solid rgba(251, 113, 133, 0.38)",
                    color: "#fda4af",
                    fontSize: "0.82rem"
                  }}
                >
                  {error}
                </Box>
              )}

              {publicaciones.length === 0 && !error ? (
                <Box
                  sx={{
                    mt: 2.25,
                    p: 2.25,
                    borderRadius: 3,
                    textAlign: "center",
                    border: "1px dashed rgba(34, 211, 238, 0.3)",
                    backgroundColor: "rgba(6, 9, 22, 0.45)"
                  }}
                >
                  <Typography sx={{ fontSize: "0.82rem", color: "#a5b4cf" }}>
                    Presiona el botón superior para traer 3 publicaciones desde
                    JSONPlaceholder.
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={1.4} sx={{ mt: 2.25 }}>
                  {publicaciones.map((publicacion, index) => (
                    <Box
                      key={publicacion.id}
                      className="animate-fade-up"
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        background:
                          "linear-gradient(135deg, rgba(34, 211, 238, 0.08) 0%, rgba(7, 10, 24, 0.72) 100%)",
                        border: "1px solid rgba(34, 211, 238, 0.24)",
                        transition:
                          "border-color 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease",
                        "&:hover": {
                          borderColor: "rgba(34, 211, 238, 0.65)",
                          boxShadow: "0 10px 26px rgba(34, 211, 238, 0.18)",
                          transform: "translateY(-2px)"
                        }
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{ mb: 0.75 }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.93rem",
                            color: "#ffffff"
                          }}
                        >
                          {TITULOS_API[index] || `Publicación ${index + 1}`}
                        </Typography>
                        <Box
                          sx={{
                            px: 0.95,
                            py: 0.22,
                            borderRadius: 1.5,
                            fontFamily: MONO_FONT,
                            fontSize: "0.69rem",
                            fontWeight: 700,
                            color: "#22d3ee",
                            backgroundColor: "rgba(34, 211, 238, 0.16)",
                            border: "1px solid rgba(34, 211, 238, 0.35)"
                          }}
                        >
                          #{String(publicacion.id).padStart(2, "0")}
                        </Box>
                      </Stack>
                      <Typography
                        sx={{
                          fontSize: "0.83rem",
                          color: "#cbd5e1",
                          lineHeight: 1.55
                        }}
                      >
                        {DESCRIPCIONES_API[index] ||
                          "Información recibida desde la API."}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>
          </Stack>
        </Box>

        {/* PIE DE PÁGINA */}
        <Box
          component="footer"
          sx={{
            mt: 6,
            pt: 3,
            pb: 2,
            borderTop: "1px solid rgba(168, 85, 247, 0.2)",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1
          }}
        >
          <Typography sx={{ color: "#a5b4cf", fontSize: "0.82rem" }}>
            Desarrollado con React y Material UI
          </Typography>
          <Typography
            sx={{
              color: "#67e8f9",
              fontSize: "0.78rem",
              fontFamily: MONO_FONT
            }}
          >
            Proyecto de aprendizaje de desarrollo web · 2026
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default App;
