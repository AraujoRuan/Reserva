'use client';

import React, { useEffect, useState } from "react";
import {
  Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, TextField, Checkbox, TablePagination,
  Box, Toolbar, InputAdornment
} from "@mui/material";
import { Delete, Edit, Add, Search } from "@mui/icons-material";

interface Reserva {
  id: number;
  local: string;
  sala: string;
  dataHoraInicio: string;
  dataHoraFim: string;
  responsavel: string;
  descricao: string;
}

export default function ReservasPage() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Omit<Reserva, "id">>({
    local: "",
    sala: "",
    dataHoraInicio: "",
    dataHoraFim: "",
    responsavel: "",
    descricao: "",
  });
  const [editId, setEditId] = useState<number | null>(null);

  const loadReservas = () => {
    const params = new URLSearchParams({
      page: page.toString(),
      size: rowsPerPage.toString(),
      q: query
    });

    fetch(`http://localhost:5001/api/reservas?${params}`)
      .then((res) => res.json())
      .then((res) => {
        setReservas(res.data);
        setTotal(res.total);
      });
  };

  useEffect(() => {
    loadReservas();
  }, [page, rowsPerPage, query]);

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editing && editId !== null) {
      await fetch(`http://localhost:5001/api/reservas/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editId, ...form }),
      });
    } else {
      await fetch("http://localhost:5001/api/reservas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setModalOpen(false);
    setForm({
      local: "",
      sala: "",
      dataHoraInicio: "",
      dataHoraFim: "",
      responsavel: "",
      descricao: "",
    });
    setEditing(false);
    setEditId(null);
    loadReservas();
  };

  const handleEdit = (reserva: Reserva) => {
    setForm({
      local: reserva.local,
      sala: reserva.sala,
      dataHoraInicio: reserva.dataHoraInicio,
      dataHoraFim: reserva.dataHoraFim,
      responsavel: reserva.responsavel,
      descricao: reserva.descricao,
    });
    setEditId(reserva.id);
    setEditing(true);
    setModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Deseja realmente excluir esta reserva?")) {
      await fetch(`http://localhost:5001/api/reservas/${id}`, { method: "DELETE" });
      loadReservas();
    }
  };

  return (
    <Paper elevation={3} sx={{ padding: 4, borderRadius: 3 }}>
      <Typography variant="h5" gutterBottom>
        Gerenciamento de Reservas
      </Typography>

      <Toolbar sx={{ display: "flex", gap: 2, justifyContent: "space-between" }}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<Add />}
          onClick={() => {
            setModalOpen(true);
            setEditing(false);
            setForm({
              local: "",
              sala: "",
              dataHoraInicio: "",
              dataHoraFim: "",
              responsavel: "",
              descricao: "",
            });
          }}
        >
          Cadastrar Nova Reserva
        </Button>

        <TextField
          size="small"
          placeholder="Buscar..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Toolbar>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Local</TableCell>
              <TableCell>Sala</TableCell>
              <TableCell>Início</TableCell>
              <TableCell>Fim</TableCell>
              <TableCell>Responsável</TableCell>
              <TableCell>Descrição</TableCell>
              <TableCell align="center">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reservas.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{r.local}</TableCell>
                <TableCell>{r.sala}</TableCell>
                <TableCell>{new Date(r.dataHoraInicio).toLocaleString()}</TableCell>
                <TableCell>{new Date(r.dataHoraFim).toLocaleString()}</TableCell>
                <TableCell>{r.responsavel}</TableCell>
                <TableCell>{r.descricao}</TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => handleEdit(r)}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(r.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {reservas.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  Nenhuma reserva encontrada
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 20]}
      />

      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editing ? "Editar Reserva" : "Cadastrar Nova Reserva"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Local" name="local" value={form.local} onChange={handleChange} fullWidth />
          <TextField label="Sala" name="sala" value={form.sala} onChange={handleChange} fullWidth />
          <TextField
            type="datetime-local"
            label="Data e Hora de Início"
            name="dataHoraInicio"
            value={form.dataHoraInicio}
            onChange={handleChange}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            type="datetime-local"
            label="Data e Hora de Fim"
            name="dataHoraFim"
            value={form.dataHoraFim}
            onChange={handleChange}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
          <TextField label="Responsável" name="responsavel" value={form.responsavel} onChange={handleChange} fullWidth />
          <TextField label="Descrição" name="descricao" value={form.descricao} onChange={handleChange} multiline rows={3} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModalOpen(false)}>Cancelar</Button>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            {editing ? "Salvar Alterações" : "Salvar"}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}



