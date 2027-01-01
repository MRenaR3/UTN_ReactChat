import { useState } from 'react';

function Sidebar({ chats, chatActivoId, onSeleccionarChat, onCrearChat }) {
  const [mostrandoForm, setMostrandoForm] = useState(false);
  const [nombreNuevo, setNombreNuevo] = useState('');

  const manejarCrear = (e) => {
    e.preventDefault();
    const nombreLimpio = nombreNuevo.trim();
    if (!nombreLimpio) return;

    onCrearChat(nombreLimpio);
    setNombreNuevo('');
    setMostrandoForm(false);
  };

  return (
    <aside className="sidebar">
      <header className="sidebar-header">
        <h2>Chats</h2>
        <button
          type="button"
          className="btn-nuevo-chat"
          onClick={() => setMostrandoForm((prev) => !prev)}
        >
          {mostrandoForm ? 'Cancelar' : '+ Nuevo'}
        </button>
      </header>

      {/* Formulario desplegable para crear un chat nuevo */}
      {mostrandoForm && (
        <form className="nuevo-chat-form" onSubmit={manejarCrear}>
          <input
            type="text"
            placeholder="Nombre del contacto o grupo..."
            value={nombreNuevo}
            onChange={(e) => setNombreNuevo(e.target.value)}
            autoFocus
          />
          <button type="submit">Crear</button>
        </form>
      )}

      <ul className="chat-list">
        {chats.map((chat) => {
          const ultimoMensaje = chat.mensajes[chat.mensajes.length - 1];
          const esActivo = chat.id === chatActivoId;

          return (
            <li
              key={chat.id}
              className={`chat-item ${esActivo ? 'activo' : ''}`}
              onClick={() => onSeleccionarChat(chat.id)}
            >
              <div className="chat-item-top">
                <span className="chat-nombre">{chat.nombre}</span>
                <span className="chat-hora">{ultimoMensaje?.hora}</span>
              </div>
              <p className="chat-preview">
                {ultimoMensaje ? ultimoMensaje.texto : 'Sin mensajes aún'}
              </p>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default Sidebar;
