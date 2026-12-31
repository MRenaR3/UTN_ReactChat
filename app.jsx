
import { useState, useEffect } from 'react';
import Sidebar from './Componentes/Sidebar';
import ChatWindow from './Componentes/ChatWindow';
import './App.css';

const CHATS_INICIALES = [
  {
    id: 1,
    nombre: 'Sofía Martínez',
    mensajes: [
      { id: 101, texto: '¡Hola! ¿Cómo venís con el proyecto de React?', mio: false, hora: '10:15' },
      { id: 102, texto: 'Bien, ya separé Sidebar y ChatWindow.', mio: true, hora: '10:16' },
    ],
  },
  {
    id: 2,
    nombre: 'Grupo Estudio',
    mensajes: [
      { id: 201, texto: 'Acuérdense de subir los avances antes del viernes.', mio: false, hora: '09:30' },
    ],
  },
];

const STORAGE_KEY = 'mis_chats_react';

function App() {
  const [chats, setChats] = useState(() => {
    const guardados = localStorage.getItem(STORAGE_KEY);
    return guardados ? JSON.parse(guardados) : CHATS_INICIALES;
  });

  const [chatActivoId, setChatActivoId] = useState(chats[0]?.id || null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  const chatActivo = chats.find((c) => c.id === chatActivoId);

  const crearChat = (nombre) => {
    const nuevoChat = {
      id: Date.now(),
      nombre,
      mensajes: [],
    };

    setChats((prev) => [nuevoChat, ...prev]); // Lo agrega arriba de todo
    setChatActivoId(nuevoChat.id); // Lo abre automáticamente
  };

  const enviarMensaje = (texto) => {
    const horaActual = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const nuevoMensaje = {
      id: Date.now(),
      texto,
      mio: true,
      hora: horaActual,
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatActivoId
          ? { ...chat, mensajes: [...chat.mensajes, nuevoMensaje] }
          : chat
      )
    );
  };

  return (
    <div className="app-layout">
      <Sidebar
        chats={chats}
        chatActivoId={chatActivoId}
        onSeleccionarChat={setChatActivoId}
        onCrearChat={crearChat}
      />
      <ChatWindow
        chatActivo={chatActivo}
        onEnviarMensaje={enviarMensaje}
      />
    </div>
  );
}

export default App;
