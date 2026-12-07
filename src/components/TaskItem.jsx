import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";
import { CheckIcon, CloseIcon, EditIcon, TrashIcon } from "./Icons.jsx";

function UncheckedCircle() {
  return (
    <Box
      sx={{
        width: 21,
        height: 21,
        borderRadius: "50%",
        border: "1.8px solid rgba(192, 132, 252, 0.55)",
        transition: "all 0.2s ease",
        backgroundColor: "rgba(15, 23, 42, 0.65)",
        boxShadow: "inset 0 0 8px rgba(168, 85, 247, 0.16)"
      }}
    />
  );
}

function CheckedCircle() {
  return (
    <Box
      sx={{
        width: 21,
        height: 21,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #22d3ee 0%, #34d399 100%)",
        color: "#022c22",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 0 16px rgba(45, 212, 191, 0.55)"
      }}
    >
      <CheckIcon size={13} strokeWidth={2.7} />
    </Box>
  );
}

export default function TaskItem({ tarea, completar, eliminar, editar }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarea.nombre);

  function iniciarEdicion() {
    setTextoEditado(tarea.nombre);
    setModoEdicion(true);
  }

  function guardarEdicion() {
    const limpio = textoEditado.trim();
    if (!limpio) return;
    editar(tarea.id, limpio);
    setModoEdicion(false);
  }

  function cancelarEdicion() {
    setTextoEditado(tarea.nombre);
    setModoEdicion(false);
  }

  return (
    <Box
      className="animate-fade-up"
      sx={{
        px: 2,
        py: 1.55,
        borderRadius: 3,
        background: tarea.completada
          ? "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(12, 17, 34, 0.65) 100%)"
          : "linear-gradient(135deg, rgba(168, 85, 247, 0.09) 0%, rgba(12, 17, 34, 0.78) 65%, rgba(34, 211, 238, 0.07) 100%)",
        border: "1px solid",
        borderColor: modoEdicion
          ? "rgba(34, 211, 238, 0.7)"
          : tarea.completada
          ? "rgba(45, 212, 191, 0.28)"
          : "rgba(168, 85, 247, 0.22)",
        boxShadow: modoEdicion
          ? "0 0 0 3px rgba(34, 211, 238, 0.18)"
          : "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        transition:
          "border-color 0.22s ease, background 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease",
        "&:hover": {
          borderColor: modoEdicion
            ? "rgba(34, 211, 238, 0.85)"
            : tarea.completada
            ? "rgba(45, 212, 191, 0.58)"
            : "rgba(34, 211, 238, 0.55)",
          boxShadow: tarea.completada
            ? "0 10px 26px rgba(16, 185, 129, 0.16)"
            : "0 10px 26px rgba(168, 85, 247, 0.18)",
          transform: "translateY(-2px)"
        }
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={1.5}
      >
        <Stack direction="row" alignItems="center" spacing={1.75} sx={{ flex: 1, minWidth: 0 }}>
          <Checkbox
            checked={tarea.completada}
            onChange={() => completar(tarea.id)}
            icon={<UncheckedCircle />}
            checkedIcon={<CheckedCircle />}
            inputProps={{
              "aria-label": tarea.completada
                ? `Marcar "${tarea.nombre}" como pendiente`
                : `Marcar "${tarea.nombre}" como completada`
            }}
            sx={{
              p: 0.65,
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              "&:hover": { backgroundColor: "rgba(168, 85, 247, 0.12)" }
            }}
          />

          {modoEdicion ? (
            <TextField
              size="small"
              fullWidth
              autoFocus
              value={textoEditado}
              onChange={(e) => setTextoEditado(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") guardarEdicion();
                if (e.key === "Escape") cancelarEdicion();
              }}
              sx={{
                "& .MuiOutlinedInput-input": {
                  py: 0.85,
                  fontSize: "0.9375rem"
                }
              }}
            />
          ) : (
            <Typography
              onDoubleClick={iniciarEdicion}
              title="Doble clic para editar"
              sx={{
                flex: 1,
                fontSize: "0.95rem",
                fontWeight: tarea.completada ? 400 : 600,
                color: tarea.completada ? "#94a3b8" : "#f8fafc",
                textDecoration: tarea.completada ? "line-through" : "none",
                textDecorationColor: "rgba(45, 212, 191, 0.65)",
                overflowWrap: "anywhere",
                cursor: "text",
                transition: "color 0.2s ease"
              }}
            >
              {tarea.nombre}
            </Typography>
          )}
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          justifyContent={{ xs: "space-between", sm: "flex-end" }}
          spacing={1}
        >
          {/* Status badge */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              px: 1.45,
              py: 0.5,
              lineHeight: 1.1,
              borderRadius: 99,
              fontSize: "0.73rem",
              fontWeight: 700,
              letterSpacing: "0.015em",
              color: tarea.completada ? "#2dd4bf" : "#f0abfc",
              backgroundColor: tarea.completada
                ? "rgba(45, 212, 191, 0.14)"
                : "rgba(217, 70, 239, 0.16)",
              border: "1px solid",
              borderColor: tarea.completada
                ? "rgba(45, 212, 191, 0.38)"
                : "rgba(232, 121, 249, 0.36)"
            }}
          >
            <Box
              component="span"
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                flexShrink: 0,
                backgroundColor: tarea.completada ? "#2dd4bf" : "#e879f9",
                boxShadow: tarea.completada
                  ? "0 0 8px #2dd4bf"
                  : "0 0 8px #e879f9"
              }}
            />
            {tarea.completada ? "Completada" : "Pendiente"}
          </Box>

          {/* Action buttons */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            {modoEdicion ? (
              <>
                <Button
                  size="small"
                  variant="contained"
                  onClick={guardarEdicion}
                  sx={{
                    minWidth: 0,
                    px: 1.5,
                    py: 0.5,
                    fontSize: "0.78rem",
                    background: "linear-gradient(135deg, #22d3ee 0%, #34d399 100%)",
                    color: "#022c22",
                    fontWeight: 700,
                    boxShadow: "0 6px 16px rgba(45, 212, 191, 0.35)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #67e8f9 0%, #6ee7b7 100%)"
                    }
                  }}
                >
                  Guardar
                </Button>
                <Tooltip title="Cancelar (Esc)">
                  <IconButton
                    size="small"
                    onClick={cancelarEdicion}
                    aria-label="Cancelar edición"
                    sx={{
                      color: "text.secondary",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 2,
                      "&:hover": {
                        color: "text.primary",
                        backgroundColor: "rgba(255,255,255,0.08)"
                      }
                    }}
                  >
                    <CloseIcon size={15} />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <>
                <Tooltip title="Editar tarea">
                  <IconButton
                    size="small"
                    onClick={iniciarEdicion}
                    aria-label={`Editar ${tarea.nombre}`}
                    sx={{
                      color: "#a5b4cf",
                      borderRadius: 2,
                      p: 0.75,
                      border: "1px solid transparent",
                      "&:hover": {
                        color: "#22d3ee",
                        backgroundColor: "rgba(34, 211, 238, 0.14)",
                        borderColor: "rgba(34, 211, 238, 0.4)"
                      }
                    }}
                  >
                    <EditIcon size={15} />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Eliminar tarea">
                  <IconButton
                    size="small"
                    onClick={() => eliminar(tarea.id)}
                    aria-label={`Eliminar ${tarea.nombre}`}
                    sx={{
                      color: "#a5b4cf",
                      borderRadius: 2,
                      p: 0.75,
                      border: "1px solid transparent",
                      "&:hover": {
                        color: "#fb7185",
                        backgroundColor: "rgba(244, 63, 94, 0.16)",
                        borderColor: "rgba(251, 113, 133, 0.42)"
                      }
                    }}
                  >
                    <TrashIcon size={15} />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
