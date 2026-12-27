# Scheduling Algorithm Simulator

An interactive CPU scheduling simulator, in Turkish and English. Enter processes, run a scheduler and see the Gantt chart, the metrics of each process and the averages.

**[Open the live application](https://scheduling-algorithm-batuhanmeral.vercel.app)**

![Control panel, algorithm explanation and editable process table](docs/image_1.png)

## Features

- Ten scheduling algorithms, each with a short explanation.
- An editable process table, with a button that generates a random set.
- An animated Gantt chart that shows CPU execution and idle periods.
- Completion, turnaround and waiting time for each process, with averages, throughput and CPU utilization.
- A comparison of all algorithms on the same input.
- Export of the results as CSV and the Gantt chart as PNG.
- Links that share the algorithm and the process set.
- Light and dark mode.

![Results table, aggregate metrics and algorithm comparison](docs/image_2.png)

## Algorithms

| Algorithm | Preemptive | How it picks the next process |
| --- | --- | --- |
| FCFS (First Come First Serve) | No | In arrival order. |
| SJF (Shortest Job First) | No | The shortest burst time. |
| SRTF (Shortest Remaining Time First) | Yes | The shortest remaining time, checked again on every arrival. |
| Round Robin | Yes | In turns, each for one time quantum. |
| Priority | No | The highest priority. |
| Priority (Preemptive) | Yes | The highest priority; a new arrival can take over the CPU. |
| Priority + Aging | Yes | The highest priority, which rises while a process waits. |
| Priority Round Robin | Yes | Round Robin within the highest priority level. |
| HRRN (Highest Response Ratio Next) | No | The highest `(waiting + burst) / burst` ratio. |
| MLFQ (Multilevel Feedback Queue) | Yes | From three queues; long jobs move down to a lower queue. |

A lower priority value means a higher priority.

## Tech stack

| Category  | Technology                                                 |
| --------- | ---------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) and React 19 |
| Language  | [TypeScript](https://www.typescriptlang.org)               |
| Styling   | [Tailwind CSS 4](https://tailwindcss.com)                  |
| Tests     | [Vitest](https://vitest.dev)                               |
| Hosting   | [Vercel](https://vercel.com)                               |

## Getting started

Requires Node.js 24.

```sh
npm install
npm run dev  # http://localhost:3000
```

## Tests and build

```sh
npm run check  # lint, type check and unit tests with coverage
npm test       # unit tests only
npm run build  # production build
```

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
