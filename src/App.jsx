import { useState } from 'react';
import './GestionPedidosApp.css';


export default function GestionPedidosApp() {
const [tab, setTab] = useState('clientes');


const clientes = [
{ id: 1, nombre: 'Juan Pérez', telefono: '3511111111', email: 'juan@mail.com', direccion: 'Av. Siempre Viva 123', zona: 'Norte', provincia: 'Córdoba' },
{ id: 2, nombre: 'María López', telefono: '3512222222', email: 'maria@mail.com', direccion: 'Calle Falsa 456', zona: 'Sur', provincia: 'Córdoba' }
];


const [pedidos, setPedidos] = useState([
{ id: 1, cliente: 'Juan Pérez', producto: 'Ventilador', cantidad: 2, precio: 12000, estado: 'Pendiente' },
{ id: 2, cliente: 'María López', producto: 'Panel Solar', cantidad: 1, precio: 75000, estado: 'Entregado' }
]);


const [nuevoPedido, setNuevoPedido] = useState({ cliente: '', producto: '', cantidad: '', precio: '', estado: 'Pendiente' });


const agregarPedido = () => {
if (!nuevoPedido.cliente || !nuevoPedido.producto) return;
const id = pedidos.length + 1;
setPedidos([...pedidos, { id, ...nuevoPedido }]);
setNuevoPedido({ cliente: '', producto: '', cantidad: '', precio: '', estado: 'Pendiente' });
};


return (
<div className="app-container">
<h1 className="app-title">Gestión de Pedidos</h1>
<div className="tabs">
<button className={tab === 'clientes' ? 'active' : ''} onClick={() => setTab('clientes')}>Clientes</button>
<button className={tab === 'pedidos' ? 'active' : ''} onClick={() => setTab('pedidos')}>Pedidos</button>
<button className={tab === 'reportes' ? 'active' : ''} onClick={() => setTab('reportes')}>Reportes</button>
</div>


{tab === 'clientes' && (
<div className="card">
<h2>Listado de Clientes</h2>
<table>
<thead>
<tr>
<th>Nombre</th>
<th>Teléfono</th>
<th>Email</th>
<th>Zona</th>
<th>Provincia</th>
</tr>
</thead>
<tbody>
{clientes.map(c => (
<tr key={c.id}>
<td>{c.nombre}</td>
<td>{c.telefono}</td>
<td>{c.email}</td>
<td>{c.zona}</td>
<td>{c.provincia}</td>
</tr>
))}
</tbody>
</table>
</div>
)}


{tab === 'pedidos' && (
<div className="card">
<h2>Gestión de Pedidos</h2>
<form className="pedido-form" onSubmit={(e) => e.preventDefault()}>
<select value={nuevoPedido.cliente} onChange={e => setNuevoPedido({ ...nuevoPedido, cliente: e.target.value })}>
<option value="">Seleccionar Cliente</option>
{clientes.map(c => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
</select>
<input placeholder="Producto" value={nuevoPedido.producto} onChange={e => setNuevoPedido({ ...nuevoPedido, producto: e.target.value })} />
<input placeholder="Cantidad" type="number" value={nuevoPedido.cantidad} onChange={e => setNuevoPedido({ ...nuevoPedido, cantidad: e.target.value })} />
<input placeholder="Precio" type="number" value={nuevoPedido.precio} onChange={e => setNuevoPedido({ ...nuevoPedido, precio: e.target.value })} />
<select value={nuevoPedido.estado} onChange={e => setNuevoPedido({ ...nuevoPedido, estado: e.target.value })}>
<option>Pendiente</option>
<option>En proceso</option>
<option>Entregado</option>
</select>
<button type="button" onClick={agregarPedido}>Agregar Pedido</button>
</form>


<table className="pedido-table">
<thead>
<tr>
<th>Cliente</th>
<th>Producto</th>
<th>Cantidad</th>
<th>Precio</th>
<th>Estado</th>
</tr>
</thead>
<tbody>
{pedidos.map(p => (
<tr key={p.id}>
<td>{p.cliente}</td>
<td>{p.producto}</td>
<td>{p.cantidad}</td>
<td>${p.precio}</td>
<td>{p.estado}</td>
</tr>
))}
</tbody>
</table>
</div>
)}


{tab === 'reportes' && (
<div className="card">
<h2>Reportes de Ventas</h2>
<div className="chart-placeholder">Gráfico de ventas (visual)</div>
</div>
)}
</div>
);
}