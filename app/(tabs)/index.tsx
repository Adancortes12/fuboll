import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';

type Jugador = {
  id: number;
  nombre: string;
  equipo: string;
  posicion: string;
  edad: number;
  foto: string;
  goles: number;
  asistencias: number;
  nacionalidad: string;
};

const dataOriginal: Jugador[] = [
  {
    id: 1,
    nombre: 'Lionel Messi',
    equipo: 'Inter Miami',
    posicion: 'Extremo',
    edad: 36,
    foto: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018',
    goles: 821,
    asistencias: 361,
    nacionalidad: 'Argentina',
  },
  {
    id: 2,
    nombre: 'Cristiano Ronaldo',
    equipo: 'Al-Nassr',
    posicion: 'Delantero',
    edad: 39,
    foto: 'https://images.unsplash.com/photo-1518091043644-c1d445eb951d',
    goles: 873,
    asistencias: 249,
    nacionalidad: 'Portugal',
  },
  {
    id: 3,
    nombre: 'Kylian Mbappé',
    equipo: 'Real Madrid',
    posicion: 'Delantero',
    edad: 25,
    foto: 'https://images.unsplash.com/photo-1551958219-acbc608c6377',
    goles: 300,
    asistencias: 120,
    nacionalidad: 'Francia',
  },
  {
    id: 4,
    nombre: 'Erling Haaland',
    equipo: 'Manchester City',
    posicion: 'Delantero',
    edad: 24,
    foto: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20',
    goles: 250,
    asistencias: 50,
    nacionalidad: 'Noruega',
  },
];

export default function App() {
  const [busqueda, setBusqueda] = useState<string>('');
  const [jugadores, setJugadores] = useState<Jugador[]>(dataOriginal);
  const [jugadorSeleccionado, setJugadorSeleccionado] = useState<Jugador | null>(null);

  const buscarJugador = (texto: string) => {
    setBusqueda(texto);

    const filtrados = dataOriginal.filter((jugador) =>
      jugador.nombre.toLowerCase().includes(texto.toLowerCase())
    );

    setJugadores(filtrados);
  };

  if (jugadorSeleccionado) {
    return (
      <ScrollView style={styles.detalleContainer}>
        <Image source={{ uri: jugadorSeleccionado.foto }} style={styles.fotoDetalle} />

        <View style={styles.cardDetalle}>
          <Text style={styles.nombreDetalle}>{jugadorSeleccionado.nombre}</Text>

          <Text style={styles.subtituloDetalle}>
            {jugadorSeleccionado.equipo} | {jugadorSeleccionado.nacionalidad}
          </Text>

          <Text style={styles.infoDetalle}>
            Posición: {jugadorSeleccionado.posicion}
          </Text>

          <Text style={styles.infoDetalle}>
            Edad: {jugadorSeleccionado.edad} años
          </Text>

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{jugadorSeleccionado.goles}</Text>
              <Text style={styles.statLabel}>Goles</Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNum}>{jugadorSeleccionado.asistencias}</Text>
              <Text style={styles.statLabel}>Asistencias</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.botonVolver}
            onPress={() => setJugadorSeleccionado(null)}
          >
            <Text style={styles.textoBoton}>Volver a la Lista</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.containerLista}>
      <Text style={styles.titulo}>⚽ Galería de Jugadores</Text>

      <TextInput
        style={styles.buscador}
        placeholder="Buscar crack..."
        value={busqueda}
        onChangeText={buscarJugador}
      />

      <FlatList
        data={jugadores}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => setJugadorSeleccionado(item)}
          >
            <Text style={styles.itemNombre}>{item.nombre}</Text>
            <Text style={styles.itemSub}>{item.equipo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  containerLista: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2e4053',
  },
  buscador: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },
  itemNombre: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemSub: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  detalleContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  fotoDetalle: {
    width: '100%',
    height: 350,
  },
  cardDetalle: {
    padding: 30,
    marginTop: -30,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  nombreDetalle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2e4053',
  },
  subtituloDetalle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 6,
  },
  infoDetalle: {
    fontSize: 16,
    marginTop: 10,
    color: '#34495e',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 25,
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 15,
  },
  statBox: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  botonVolver: {
    backgroundColor: '#2e4053',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
  },
});