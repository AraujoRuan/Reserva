'use client';

import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";

interface Reserva {
  id: number;
  local: string;
  sala: string;
  dataHoraInicio: string;
  dataHoraFim: string;
  responsavel: string;
  descricao: string;
}

export default function ListaReservas() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [editOpen, setEditOpen] = useState(false);
  const [reservaEdit, setReservaEdit] = useState<Reserva | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/reservas")
      .then((res) => res.json())
      .then(setReservas)
      .catch((err) => console.error("Erro ao carregar reservas:", err));
  }, []);

  const excluirReserva = async (id: number) => {
    if (window.confirm("Deseja realmente excluir esta reserva?")) {
      await fetch(`http://localhost:5000/api/reservas/${id}`, { method: "DELETE" });
      setReservas((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const abrirEdicao = (reserva: Reserva) => {
    setReservaEdit(reserva);
    setEditOpen(true);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (reservaEdit) {
      setReservaEdit({ ...reservaEdit, [e.target.name]: e.target.value });
    }
  };

  const salvarEdicao = async () => {
    if (!reservaEdit) return;

    await fetch(`http://localhost:5000/api/reservas/${reservaEdit.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservaEdit),
    });

    setReservas((prev) =>
      prev.map((r) => (r.id === reservaEdit.id ? reservaEdit : r))
    );

    setEditOpen(false);
    setReservaEdit(null);
  };

  return (
    <Paper elevation={3} sx={{ padding: 4, borderRadius: 3 }}>
      <Typography variant="h5" gutterBottom>
        Lista de Reservas
      </Typography>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Local</strong></TableCell>
              <TableCell><strong>Sala</strong></TableCell>
              <TableCell><strong>Início</strong></TableCell>
              <TableCell><strong>Fim</strong></TableCell>
              <TableCell><strong>Responsável</strong></TableCell>
              <TableCell><strong>Descrição</strong></TableCell>
              <TableCell align="center"><strong>Ações</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reservas.map((reserva) => (
              <TableRow key={reserva.id}>
                <TableCell>{reserva.local}</TableCell>
                <TableCell>{reserva.sala}</TableCell>
                <TableCell>{new Date(reserva.dataHoraInicio).toLocaleString()}</TableCell>
                <TableCell>{new Date(reserva.dataHoraFim).toLocaleString()}</TableCell>
                <TableCell>{reserva.responsavel}</TableCell>
                <TableCell>{reserva.descricao}</TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => abrirEdicao(reserva)}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => excluirReserva(reserva.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal de Edição */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Editar Reserva</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField label="Local" name="local" value={reservaEdit?.local || ""} onChange={handleEditChange} fullWidth />
          <TextField label="Sala" name="sala" value={reservaEdit?.sala || ""} onChange={handleEditChange} fullWidth />
          <TextField type="datetime-local" label="Data e Hora de Início" name="dataHoraInicio" value={reservaEdit?.dataHoraInicio || ""} onChange={handleEditChange} fullWidth InputLabelProps={{ shrink: true }} />
          <TextField type="datetime-local" label="Data e Hora de Fim" name="dataHoraFim" value={reservaEdit?.dataHoraFim || ""} onChange={handleEditChange} fullWidth InputLabelProps={{ shrink: true }} />
          <TextField label="Responsável" name="responsavel" value={reservaEdit?.responsavel || ""} onChange={handleEditChange} fullWidth />
          <TextField label="Descrição" name="descricao" value={reservaEdit?.descricao || ""} onChange={handleEditChange} multiline rows={3} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancelar</Button>
          <Button onClick={salvarEdicao} variant="contained" color="primary">
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
