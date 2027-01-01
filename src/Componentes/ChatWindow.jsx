import { useState } from 'react';

function ChatWindow({ chatActivo, onEnviarMensaje }) {
  const [nuevoTexto, setNuevoTexto] = useState('');

  if (!chatActivo) {
    return (
      <main className="chat-window">
        <div className="empty-state">
          <p>Seleccioná un chat para empezar</p>
        </div>
      </main>
    );
  }

  const manejarEnvio = (e) => {
    e.preventDefault();
    const textoLimpio = nuevoTexto.trim();
    if (!textoLimpio) return;

    onEnviarMensaje(textoLimpio);
    setNuevoTexto('');
  };

  return (
    <main className="chat-window">
      <header className="chat-header">
        <h3>{chatActivo.nombre}</h3>
      </header>

      <section className="messages-container">
        {chatActivo.mensajes.length === 0 ? (
          <p className="sin-mensajes">No hay mensajes todavía. ¡Escribí el primero!</p>
        ) : (
          chatActivo.mensajes.map((msg) => (
            <div
              key={msg.id}
              className={`message-bubble ${msg.mio ? 'mio' : 'otro'}`}
            >
              <p className="message-text">{msg.texto}</p>
              <span className="message-time">{msg.hora}</span>
            </div>
          ))
        )}
      </section>

      <form className="message-input-area" onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Escribí un mensaje..."
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </main>
  );
}

export default ChatWindow;
