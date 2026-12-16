# DriveGPT

**Teaching AI to Drive.**

DriveGPT is an open-world, browser-based autonomous driving simulator concept featuring **GPTCar 1**, the **DriveOS** vehicle interface, virtual cameras, neural learning experiments, generational evolution, and robotaxi simulation.

> **Status:** early foundation (v0.1.0). The current dashboard is a UI scaffold. The 3D city, vehicle physics, trained AI, camera perception, and robotaxi behavior are not implemented yet.

## Project principles

- Virtual simulation only — no connection to real vehicles or real driving controls.
- A hybrid architecture is planned: a learning system alongside an independent safety layer.
- Training data and simulator progress are intended to be stored locally in the browser with IndexedDB.
- Safety constraints must remain separate from the learning model.

## Tech stack

- Next.js + TypeScript
- Three.js / React Three Fiber for the future 3D world
- Rapier for future vehicle physics
- IndexedDB for local browser storage
- Web Workers for future simulation and training tasks

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

Import this repository into Vercel. The initial dashboard requires no environment variables. Vercel will use the Next.js framework preset and run `npm run build`.

## Planned storage

```text
DriveGPT Storage/
├── brain/
│   ├── current-model
│   ├── best-model
│   └── generations/
├── training/
│   ├── continuous-progress
│   └── evolution-history
├── vehicle/
│   └── gptcar1-settings
└── statistics/
    ├── driving-records
    └── robotaxi-trips
```

In the browser implementation, these logical groups map to IndexedDB object stores rather than ordinary folders on the user's computer.

## Development roadmap

1. Foundation and dashboard
2. GPTCar 1 model and virtual physics
3. DriveGPT AI core and independent safety checks
4. Virtual camera and perception system
5. Open-world city, traffic, pedestrians, and signals
6. Robotaxi trip simulation
7. Local persistence, statistics, and evolution experiments

## License

MIT
