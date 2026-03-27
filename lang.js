const languages = {
  ES: {
    crearEquipo: "Crear Equipo",
    fichar: "Fichar",
    demand: "Demandar",
    offer: "Oferta",
    sign: "Fichar",
    override: "Editar Equipo",
    appoint: "Designar",
    promote: "Promocionar",
    pasarFO: "Pasar FO",
    disband: "Disolver",
    mensajes: {
      equipoCreado: nombre => `✅ Equipo ${nombre} creado`,
      yaEsDT: "❌ Ya eres DT",
      noEsDT: "❌ No eres DT",
      jugadorFichado: jugador => `✅ ${jugador} fichado`,
      freeAgent: "🚪 Ahora eres Free Agent",
    }
  },
  EN: {
    crearEquipo: "Create Team",
    fichar: "Sign",
    demand: "Demand",
    offer: "Offer",
    sign: "Sign",
    override: "Override Team",
    appoint: "Appoint",
    promote: "Promote",
    pasarFO: "Transfer FO",
    disband: "Disband",
    mensajes: {
      equipoCreado: nombre => `✅ Team ${nombre} created`,
      yaEsDT: "❌ You are already FO",
      noEsDT: "❌ You are not FO",
      jugadorFichado: jugador => `✅ ${jugador} signed`,
      freeAgent: "🚪 You are now Free Agent",
    }
  },
  BR: {
    crearEquipo: "Criar Time",
    fichar: "Contratar",
    demand: "Demandar",
    offer: "Oferta",
    sign: "Contratar",
    override: "Editar Time",
    appoint: "Nomear",
    promote: "Promover",
    pasarFO: "Transferir FO",
    disband: "Dissolver",
    mensajes: {
      equipoCreado: nombre => `✅ Time ${nombre} criado`,
      yaEsDT: "❌ Você já é FO",
      noEsDT: "❌ Você não é FO",
      jugadorFichado: jugador => `✅ ${jugador} contratado`,
      freeAgent: "🚪 Agora você é Free Agent",
    }
  }
};

module.exports = languages;