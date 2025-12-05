# Taller Angular - Gestión de Series de TV

Este es un proyecto Angular desarrollado para gestionar series de televisión según los requerimientos del taller.

## Características Implementadas

### ✅ Punto No. 1 (75%)

- **Módulo para series (5%)**: Módulo `SeriesModule` en `/src/app/series/`
- **Clase Serie (10%)**: Clase con todos los atributos necesarios en `/src/app/models/serie.ts`
- **Servicio HTTP (10%)**: Servicio que obtiene datos de la API externa en `/src/app/services/series.service.ts`
- **Componente listar series (10%)**: Tabla Bootstrap con columnas ID, Name, Channel y Seasons en `/src/app/series/series-list/`

## Estructura del Proyecto

```
src/
├── app/
│   ├── models/
│   │   └── serie.ts                    # Clase Serie con atributos
│   ├── series/
│   │   ├── series-list/
│   │   │   ├── series-list.component.ts
│   │   │   ├── series-list.component.html
│   │   │   └── series-list.component.css
│   │   └── series.module.ts            # Módulo de series
│   ├── services/
│   │   └── series.service.ts           # Servicio HTTP
│   ├── app.component.html
│   ├── app.component.ts
│   ├── app.component.css
│   └── app.module.ts
├── index.html
├── main.ts
└── styles.css
```

## Fuente de Datos

Los datos de las series se obtienen de la siguiente URL:
```
https://gist.githubusercontent.com/josejbocanegra/8490b48961a69dcd2bfd8a360256d0db/raw/34ff30dbc32392a69eb0e08453a3fc975a3890f0/series.json
```

## Tecnologías Utilizadas

- **Angular 16**: Framework principal
- **TypeScript**: Lenguaje de programación
- **Bootstrap 5**: Framework CSS para estilos
- **RxJS**: Para manejo de observables
- **HttpClient**: Para peticiones HTTP

## Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm

### Pasos de instalación

1. Clonar o descargar el proyecto
2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Ejecutar el servidor de desarrollo:
   ```bash
   npm start
   ```

4. Abrir el navegador en `http://localhost:4200`

## Comandos Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Construye el proyecto para producción
- `npm test` - Ejecuta las pruebas unitarias
- `npm run lint` - Ejecuta el linter

## Funcionalidades

### Tabla de Series
La aplicación muestra una tabla con la siguiente información:
- **ID**: Identificador único de la serie
- **Name**: Nombre de la serie
- **Channel**: Canal donde se transmite
- **Seasons**: Número de temporadas

### Características de la Interfaz
- Diseño responsivo con Bootstrap 5
- Tabla con estilos profesionales
- Header con el título de la aplicación
- Indicador de carga mientras se obtienen los datos
- Manejo de errores en caso de fallos en la conexión

## Arquitectura

El proyecto sigue las mejores prácticas de Angular:
- **Separación de responsabilidades**: Servicios para lógica de negocio, componentes para UI
- **Módulos organizados**: Funcionalidades agrupadas en módulos específicos
- **Tipado fuerte**: Uso de TypeScript e interfaces
- **Programación reactiva**: Uso de Observables para manejo asíncrono

## Autor

Desarrollado como parte del taller de Angular para la gestión de series de televisión.